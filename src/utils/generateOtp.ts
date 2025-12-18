import { upperCase } from 'lodash';

import Password from './Password';

const CONSTANT_NUMBERS = '0123456789';
const CONSTANT_ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

const generateOtp = async (
  length = 7,
  alphaNumeric = false,
): Promise<[string, string]> => {
  const charSet = !alphaNumeric
    ? CONSTANT_NUMBERS
    : `${CONSTANT_NUMBERS}${CONSTANT_ALPHABET}`;

  let otp = '';

  for (let x = 0; x < length; x += 1) {
    const n = Math.floor(Math.random() * charSet.length);

    otp += !(n % 2) ? upperCase(charSet[n]) : charSet[n];
  }

  const hashOtp = await new Password().hashPassword(otp);

  return [otp, hashOtp];
};

export default generateOtp;
