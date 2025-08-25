import { v4 as uuid } from 'uuid';

export const generateFileName = (mimeType: string) => {
  return uuid() + '.' + mimeType.split('/')[1];
};
