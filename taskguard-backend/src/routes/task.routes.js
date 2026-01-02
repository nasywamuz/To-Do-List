import express from 'express';
import checkData from '../middleware/checkData.js';
import { taskSchema } from '../validation/server.js';

export default function createTaskRoutes({ taskController, authMiddleware }) {
  const router = express.Router();

  router.use(authMiddleware);

  router.get('/', taskController.getAll);

  router.post('/', checkData(taskSchema), taskController.create);

  router.put('/:id', checkData(taskSchema), taskController.update);

  router.delete('/:id', taskController.delete);

  return router;
}