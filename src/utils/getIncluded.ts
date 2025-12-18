import { camelCase, isEmpty, upperFirst } from 'lodash';

interface Index {
  [key: string]: any;
}

export default function getIncluded(index: Index = {}, include: string[]) {
  if (!include || isEmpty(include)) return '';

  return Object.entries(index)
    .filter(([key]) => include.includes(key))
    .map(([key, value]) => {
      let select;
      let match;
      let options;
      let path = value;

      if (typeof value !== 'string') {
        path = value[0];
        select = value[1];
        match = value[2];
        options = value[3];
      }

      return {
        path,
        model: upperFirst(camelCase(key)),
        select,
        match,
        options,
      };
    });
}
