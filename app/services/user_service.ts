import { type ApiResponse, ResponseBuilder } from '#helpers/response';
import User from '#models/user';
import Otp from '#models/otp';
import crypto from 'node:crypto';

type LogicRequestPayload = {
  phone: string;
};

class UserService {
  public async createUserAndSendOTP(payload: LogicRequestPayload): Promise<Readonly<ApiResponse<unknown>>> {
    const { phone } = payload;
    let user = await User.findOne({ phone });
    user ??= await User.create({ phone });
    const otpData = await this.sendOTP(user);
    return new ResponseBuilder().setMessage('OTP sent successfully').setData(otpData).build();
  }

  public async sendOTP(user: User): Promise<{ otp?: number; hashCode?: string; expiresAt?: Date }> {
    const otp = Math.floor(100000 + Math.random() * 900000);
    const expiresIn = 10 * 60 * 1000; // 5 minutes in milliseconds
    const hashCode = crypto
      .createHash('sha256')
      .update(otp.toString() + user.id)
      .digest('hex');
    await Promise.all([
      Otp.deleteBy({ userId: user.id }),
      Otp.create({
        code: otp.toString(),
        userId: user.id,
        expiresAt: new Date(Date.now() + expiresIn),
        hashCode,
      }),
    ]);

    const otpData = {
      otp,
      hashCode,
      expiresAt: new Date(Date.now() + expiresIn),
    };
    return otpData;
  }

  public async verifyOTP(otp: string, hashCode: string): Promise<Readonly<ApiResponse<unknown>>> {
    const otpRecord = await Otp.findOne({ hashCode });
    if (!otpRecord) {
      return new ResponseBuilder().setMessage('Invalid OTP').setStatus(400).build();
    }
    if (otpRecord.expiresAt < new Date()) {
      return new ResponseBuilder().setMessage('OTP expired').setStatus(400).build();
    }
    if (otpRecord.code !== otp) {
      return new ResponseBuilder().setMessage('Invalid OTP').setStatus(400).build();
    }
    const user = await User.find(otpRecord.userId);
    if (!user) {
      return new ResponseBuilder().setMessage('User not found').setStatus(404).build();
    }
    const token = await User.accessTokens.create(user);

    return new ResponseBuilder()
      .setMessage('OTP verified successfully')
      .setData({ type: 'bearer', value: token.value?.release(), expiresAt: token.expiresAt })
      .build();
  }
}

export default new UserService();
