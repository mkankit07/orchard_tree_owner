import RequestValidator from '#decorators/request_validator';
import { ResponseBuilder } from '#helpers/response';
import userService from '#services/user_service';
import { UserRequestValidator } from '#validators/requests/user_request_validator';
import { VerifyOtpValidator } from '#validators/requests/verify_otp_validator';
import type { HttpContext } from '@adonisjs/core/http';

export default class UserController {
  @RequestValidator(UserRequestValidator)
  async requestOtp({ response, request }: HttpContext): Promise<void> {
    const responseData = await userService.createUserAndSendOTP({ phone: request.input('phone') });
    response.status(responseData.status || 200).send(responseData);
  }

  @RequestValidator(VerifyOtpValidator)
  async verifyOtp({ response, request }: HttpContext): Promise<void> {
    const { otp, hashCode } = request.only(['otp', 'hashCode']);
    const responseData = await userService.verifyOTP(otp, hashCode);
    response.status(responseData.status || 200).send(responseData);
  }

  async me({ response }: HttpContext): Promise<void> {
    const responseData = ResponseBuilder.ok('Authenticated');
    response.status(responseData.status || 200).send(responseData);
  }
}
