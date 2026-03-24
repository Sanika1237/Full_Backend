
import crypto from 'crypto';

export const generateHash = (prevHash: string, data: string) => {
  return crypto.createHash('sha256').update(prevHash + data).digest('hex');
};
