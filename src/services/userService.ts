import User from '@models/user';
import bcrypt from 'bcrypt';
import { BCRYPT_SALT_ROUNDS } from '@config/bcrypt';

export const createUserService = async (name: string, email: string, password: string) => {
  const hashedPassword = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
  return User.create({ name, email, password: hashedPassword });
};

export const getUsersService = async () => {
  return User.find().select('-password');
};

export const getUserService = async (id: string) => {
  return User.findById(id).select('-password');
};

export const updateUserService = async (id: string, name: string, email: string, password?: string) => {
  let update: any = { name, email };
  if (password) {
    update.password = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
  }
  return User.findByIdAndUpdate(id, update, { new: true });
};

export const deleteUserService = async (id: string) => {
  return User.findByIdAndDelete(id);
};
