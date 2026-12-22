import crypto from 'crypto';

export function hashPw(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

export function newToken() {
  return crypto.randomBytes(32).toString('base64url');
}

export function publicUser(u) {
  const { passSalt, passHash, ...rest } = u;
  return rest;
}
