import { Router } from 'express';
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';
import validateRequest from '../middlewares/validateRequest.js';
import {
  createTaskValidation,
  updateTaskValidation,
  taskIdValidation,
} from '../validators/taskValidator.js';

const router = Router();

router.get('/', getTasks);
router.get('/:id', taskIdValidation, validateRequest, getTaskById);
router.post('/', createTaskValidation, validateRequest, createTask);
router.put('/:id', updateTaskValidation, validateRequest, updateTask);
router.delete('/:id', taskIdValidation, validateRequest, deleteTask);

export default router;
