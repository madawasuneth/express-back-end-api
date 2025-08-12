import { Router } from 'express';
import { createProject, getProjects, getProject, updateProject, deleteProject } from '../controllers/projectController';
import { projectSchema } from '../validators/projectValidator';
import { validate } from '../middlewares/validate';

const router = Router();

router.post('/', validate(projectSchema), createProject);
router.get('/', getProjects);
router.get('/:id', getProject);
router.put('/:id', validate(projectSchema), updateProject);
router.delete('/:id', deleteProject);

export default router;
