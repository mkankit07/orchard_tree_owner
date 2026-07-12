import RequestValidator from '#decorators/request_validator';
import type { HttpContext } from '@adonisjs/core/http';
import { ResponseBuilder } from '#helpers/response';
import certificateService from '#services/certificate_service';
import welcomeKitService from '#services/welcome_kit_service';
import {
  CertificateGenerateValidator,
  WelcomeKitStatusValidator,
} from '#validators/requests/orchard/certificate_welcome_kit_validators';

export default class CertificateWelcomeKitController {
  @RequestValidator(CertificateGenerateValidator)
  public async generateCertificate({ request, response }: HttpContext): Promise<void> {
    const payload = request.only(['userId', 'treeId', 'subscriptionId']);
    const certificate = await certificateService.generate(payload.userId, payload.treeId, payload.subscriptionId);
    response.status(201).send(new ResponseBuilder().setMessage('Certificate generated').setData(certificate).build());
  }

  public async getCertificates({ params, request, response }: HttpContext): Promise<void> {
    const page = Number(request.input('page', 1));
    const perPage = Number(request.input('perPage', 20));
    const certificates = await certificateService.listByUser(params.userId, page, perPage);
    response.status(200).send(new ResponseBuilder().setMessage('Certificates fetched').setData(certificates).build());
  }

  @RequestValidator(WelcomeKitStatusValidator)
  public async updateWelcomeKitStatus({ params, request, response }: HttpContext): Promise<void> {
    const payload = request.only(['status', 'courierTrackingNumber']);
    const welcomeKit = await welcomeKitService.updateStatus(
      params.id,
      payload.status as never,
      payload.courierTrackingNumber,
    );
    if (!welcomeKit) {
      response.status(404).send(ResponseBuilder.error(404, 'Welcome kit not found'));
      return;
    }

    response.status(200).send(new ResponseBuilder().setMessage('Welcome kit updated').setData(welcomeKit).build());
  }
}
