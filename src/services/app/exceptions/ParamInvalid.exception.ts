import { UnprocessableDataEntryException } from 'common/exceptions';

export default class ParamInvalidException {
  constructor(data: Record<string, string[] | string>) {
    throw new UnprocessableDataEntryException({
      data,
      message: 'Data format of the params and queries are invalid.',
    });
  }
}
