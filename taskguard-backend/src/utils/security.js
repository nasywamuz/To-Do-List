import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export default function createSecurity() {
  const SECRET_KEY = process.env.JWT_SECRET;

  return {
    async hashPassword(password) {
      return await bcrypt.hash(password, 10);
    },

    async verifyPassword(password, hash) {
      return await bcrypt.compare(password, hash);
    },

    generateToken(payload) {
      return jwt.sign(payload, SECRET_KEY, { expiresIn: '1d' });
    },

    verifyToken(token) {
      try {
        return jwt.verify(token, SECRET_KEY);
      } catch (error) {

        return null;
      }
    }
  };
}