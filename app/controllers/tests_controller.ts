import RequestValidator from '#decorators/request_validator';
import { ResponseBuilder } from '#helpers/response';
import { TestRequestValidator } from '#validators/requests/test_request_validator';
import type { HttpContext } from '@adonisjs/core/http';

export default class TestsController {
  @RequestValidator(TestRequestValidator)
  async index({ response }: HttpContext): Promise<void> {
    const posts = [
      { id: 1, title: 'Getting started with AdonisJS' },
      { id: 2, title: 'Understanding controllers' },
    ];
    const responseData = new ResponseBuilder().setMessage('ok').setData(posts).build();
    response.send(responseData);
  }
}
