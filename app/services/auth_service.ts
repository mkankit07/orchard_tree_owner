import crypto from 'node:crypto';
import User from '#models/user';
import Otp from '#models/otp';
import notificationService from '#services/notification_service';
import BadRequestException from '#exceptions/bad_request_exception';
import NoDataFoundException from '#exceptions/no_data_found_exception';

class AuthService {
  public async login(payload: {
    phone: string;
    fullName?: string;
    email?: string;
    deviceDetails?: Record<string, unknown>;
  }): Promise<{ hashCode: string; isNewUser: boolean }> {
    let user = await User.findOne({ phone: payload.phone });
    const isNewUser = !user;

    if (!user) {
      user = await User.create({
        phone: payload.phone,
        fullName: payload.fullName || '',
        email: payload.email || '',
        status: 'pending',
        isActive: false,
        role: 'user',
      });
    } else {
      if (payload.fullName && !user.fullName) {
        user.fullName = payload.fullName;
      }
      if (payload.email && !user.email) {
        user.email = payload.email;
      }
      await user.save();
    }

    const otpData = await this.sendOtp(user.id, payload.deviceDetails || {});
    return {
      ...otpData,
      isNewUser,
    };
  }

  public async sendOtp(userId: string, deviceDetails: Record<string, unknown> = {}): Promise<{ hashCode: string }> {
    const user = await User.findOrFail(userId);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const hashCode = crypto.createHash('sha256').update(`${otp}.${user.id}`).digest('hex');
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await Otp.deleteBy({ userId: user.id });
    await Otp.create({ code: otp, hashCode, userId: user.id, expiresAt, deviceDetails });

    await notificationService.sendWhatsApp({
      userId: user.id,
      type: 'otp',
      subject: 'OTP Verification',
      message: `Your OTP is ${otp}`,
      meta: { expiresAt: expiresAt.toISOString() },
    });

    return { hashCode };
  }

  public async sendOtpByPhone(
    phone: string,
    deviceDetails: Record<string, unknown> = {},
  ): Promise<{ hashCode: string }> {
    const user = await User.findOne({ phone });
    if (!user) {
      throw new NoDataFoundException('User not found');
    }

    return this.sendOtp(user.id, deviceDetails);
  }

  public async verifyOtp(payload: { phone: string; otp: string; hashCode: string }): Promise<User> {
    const user = await User.findOne({ phone: payload.phone });
    if (!user) {
      throw new NoDataFoundException('User not found');
    }

    const otpRecord = await Otp.findOne({ userId: user.id, hashCode: payload.hashCode });
    if (!otpRecord) {
      throw new BadRequestException('Invalid OTP');
    }
    if (otpRecord.expiresAt < new Date()) {
      throw new BadRequestException('OTP expired');
    }
    if (otpRecord.code !== payload.otp) {
      throw new BadRequestException('Invalid OTP');
    }

    user.status = 'active';
    user.isActive = true;
    await user.save();

    await otpRecord.delete();
    return user;
  }

  public async verifyOtpAndIssueToken(payload: {
    phone: string;
    otp: string;
    hashCode: string;
  }): Promise<{ token: string; userId: string }> {
    const user = await this.verifyOtp(payload);
    const token = await User.accessTokens.create(user);

    return {
      userId: user.id,
      token: token.value?.release() || '',
    };
  }

  public async updateProfile(userId: string, fullName: string): Promise<{ userId: string; fullName: string }> {
    const user = await User.findOne({ id: userId });
    if (!user) {
      throw new NoDataFoundException('User not found');
    }
    user.fullName = fullName;
    await user.save();
    return {
      userId: user.id,
      fullName: user.fullName,
    };
  }
}

export default new AuthService();
