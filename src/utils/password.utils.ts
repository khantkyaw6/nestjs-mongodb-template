import * as bcrypt from 'bcrypt';

export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 10;
  const salt = (await bcrypt.genSalt(saltRounds)) as string;
  const hashedPassword = (await bcrypt.hash(password, salt)) as string;
  return hashedPassword;
};

export const comparePassword = async (
  password: string,
  hash: string,
): Promise<boolean> => {
  const result = (await bcrypt.compare(password, hash)) as boolean;
  return result;
};
