import BaseException from './base_exception.js';

export default class BadRequestException extends BaseException {
  constructor(message: string, code = 'E_BAD_REQUEST') {
    super(message, 400, code);
  }
}
