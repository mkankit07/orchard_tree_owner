import type { HttpContext } from '@adonisjs/core/http';
import { ResponseBuilder } from '#helpers/response';
import dashboardService from '#services/dashboard_service';

export default class DashboardController {
  public async customer({ params, response }: HttpContext): Promise<void> {
    const dashboard = await dashboardService.customer(params.userId);
    response
      .status(200)
      .send(new ResponseBuilder().setMessage('Customer dashboard fetched').setData(dashboard).build());
  }

  public async admin({ response }: HttpContext): Promise<void> {
    const dashboard = await dashboardService.admin();
    response.status(200).send(new ResponseBuilder().setMessage('Admin dashboard fetched').setData(dashboard).build());
  }
}
