import express from 'express';
import checkData from '../middleware/checkData.js';
import { registerSchema, loginSchema, updateUserSchema } from '../validation/server.js';

export default function createUserRoutes({ userController, authMiddleware }) {
  const router = express.Router();

  router.post('/register', checkData(registerSchema), userController.register);
  router.post('/login', checkData(loginSchema), userController.login);

  router.use(authMiddleware);

  router.get('/', userController.getAll); 
  router.get('/:id', userController.getById);
  
  router.put('/:id', checkData(updateUserSchema), userController.update);

  router.delete('/me', userController.delete);

  return router;
}