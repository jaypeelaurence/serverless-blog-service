import { HttpException, HttpStatus } from '@nestjs/common';
import { Exception } from 'common/models';
import { toTitleCase } from 'utils/string';

export default class DataExistException extends HttpException {
  constructor(props: Exception) {
    const { collection, id, message, data } = props;

    let error: any;

    if (id) error += id ? `Data ${id} ` : 'Data';

    if (collection)
      error += collection ? `in ${toTitleCase(collection)} collection ` : '';

    error += 'already exist.';

    if (message) error = message;

    if (data) {
      error = { message: error, data };
    }

    super(error, HttpStatus.UNPROCESSABLE_ENTITY);
  }
}
