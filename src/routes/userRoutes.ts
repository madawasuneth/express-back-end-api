import { Router } from 'express';

import { createUser, getUsers, getUser, updateUser, deleteUser } from '../controllers/userController';
import { userSchema } from '../validators/userValidator';
import { validate } from '../middlewares/validate';

const router = Router();

router.post('/', validate(userSchema), createUser);
router.get('/', getUsers);
router.get('/:id', getUser);
router.put('/:id', validate(userSchema), updateUser);
router.delete('/:id', deleteUser);

export default router;
