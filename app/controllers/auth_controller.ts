import RequestValidator from '#decorators/request_validator';
import type { HttpContext } from '@adonisjs/core/http';
import { ResponseBuilder } from '#helpers/response';
import authService from '#services/auth_service';
import {
  ResendOtpValidator,
  VerifyOtpValidator,
  LoginValidator,
  UpdateProfileValidator,
} from '#validators/requests/orchard/auth_validators';

export default class AuthController {
  @RequestValidator(LoginValidator)
  public async login({ request, response }: HttpContext): Promise<void> {
    const payload = request.only(['phone', 'fullName', 'email', 'deviceDetails']);
    const data = await authService.login(payload);
    response
      .status(200)
      .send(new ResponseBuilder().setMessage('OTP sent. Please verify to complete login').setData(data).build());
  }

  @RequestValidator(ResendOtpValidator)
  public async resendOtp({ request, response }: HttpContext): Promise<void> {
    const payload = request.only(['phone', 'deviceDetails']);
    const otpData = await authService.sendOtpByPhone(payload.phone, payload.deviceDetails || {});
    response.status(200).send(new ResponseBuilder().setMessage('OTP resent').setData(otpData).build());
  }

  @RequestValidator(VerifyOtpValidator)
  public async verifyOtp({ request, response }: HttpContext): Promise<void> {
    const payload = request.only(['phone', 'otp', 'hashCode']);
    const data = await authService.verifyOtpAndIssueToken(payload as { phone: string; otp: string; hashCode: string });
    response.status(200).send(new ResponseBuilder().setMessage('OTP verified successfully').setData(data).build());
  }

  @RequestValidator(UpdateProfileValidator)
  public async updateProfile({ auth, request, response }: HttpContext): Promise<void> {
    await auth.authenticate();
    const payload = request.only(['fullName']);
    const user = await authService.updateProfile(auth.user!.id, payload.fullName);
    response.status(200).send(new ResponseBuilder().setMessage('Profile updated').setData(user).build());
  }
}
