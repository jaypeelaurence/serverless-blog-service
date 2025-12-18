import { DataExistException } from 'common/exceptions';

export default class EmailAlreadyRegisteredException {
  constructor(data?: any) {
    throw new DataExistException({
      data,
      message: 'Email already registered.',
    });
  }
}
