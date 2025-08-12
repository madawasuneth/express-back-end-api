import { Router } from 'express';
import { createTask, getTasks, getTask, updateTask, deleteTask } from '../controllers/taskController';
import { taskSchema } from '../validators/taskValidator';
import { validate } from '../middlewares/validate';

const router = Router();

router.post('/', validate(taskSchema), createTask);
router.get('/', getTasks);
router.get('/:id', getTask);
router.put('/:id', validate(taskSchema), updateTask);
router.delete('/:id', deleteTask);

export default router;
