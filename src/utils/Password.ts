import * as bcrypt from 'bcrypt';

export default class Password {
  constructor(private readonly _bcrypt = bcrypt) {}

  async generatePassword(password: string): Promise<string> {
    const defaultLen = 3;

    const splitPwd = password.split('');
    const pwdLen = Math.ceil(splitPwd.length / defaultLen);

    const salt = process.env.SALT_SECRET ?? '';
    const splitSalt = salt.split('');
    const saltLen = Math.ceil(splitSalt.length / pwdLen);

    const result: string[] = [];

    for (let i = 0; i < splitPwd.length; i += defaultLen) {
      const items: string[] = [];

      for (let j = 0; j < defaultLen && i + j < splitPwd.length; j++) {
        items.push(splitPwd[i + j]);
      }

      if (items.length > 0) result.push(items.join(''));
    }

    const result2: string[] = [];

    for (let i = 0; i < splitSalt.length; i += saltLen) {
      const items: string[] = [];

      for (let j = 0; j < saltLen && i + j < splitSalt.length; j++) {
        items.push(splitSalt[i + j]);
      }

      if (items.length > 0) result2.push(items.join(''));
    }

    return result.map((str, i) => `${str}${result2[i] ?? ''}`).join('');
  }

  async hashPassword(password: string): Promise<string> {
    const transformed = await this.generatePassword(password);
    const salt = await this._bcrypt.genSalt();

    return this._bcrypt.hash(transformed, salt);
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    return this._bcrypt.compare(password, hash);
  }
}
