import { HttpException, HttpStatus } from '@nestjs/common';

export default class UnableToDeleteException extends HttpException {
  constructor() {
    super(
      'Unable to delete data. Data you are trying to delete has associated Id.',
      HttpStatus.UNPROCESSABLE_ENTITY,
    );
  }
}
