/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

import { Request, Response } from 'express';
import {
  createUserService,
  getUsersService,
  getUserService,
  updateUserService,
  deleteUserService
} from '@services/userService';
import { success, fail } from '@utils/response';
import logger from '@utils/logger';

/**
 * @swagger
 * /users:
 *   post:
 *     parameters:
 *       - in: header
 *         name: x-client-type
 *         schema:
 *           type: string
 *         required: false
 *         description: Set to 'mobile' to use Bearer token in Authorization header (required for mobile clients)
 *         default: mobile
 *     security:
 *       - bearerAuth: []
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *     responses:
 *       201:
 *         description: User created
 *         content:
  *           application/json:
  *             schema:
  *               type: object
  *               properties:
  *                 error:
  *                   type: boolean
  *                 message:
  *                   type: string
  *                 data:
  *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: Invalid input
 */
export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    const user = await createUserService(name, email, password);
    res.status(201).json(success(user, 'User created'));
  } catch (err) {
    logger.error('Create user error:', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(400).json(fail((err as Error).message));
  }
};

/**
 * @swagger
 * /users:
 *   get:
 *     parameters:
 *       - in: header
 *         name: x-client-type
 *         schema:
 *           type: string
 *         required: false
 *         description: Set to 'mobile' to use Bearer token in Authorization header (required for mobile clients)
 *     security:
 *       - bearerAuth: []
 *     summary: Get all users
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: List of users
 *         content:
  *           application/json:
  *             schema:
  *               type: object
  *               properties:
  *                 error:
  *                   type: boolean
  *                 message:
  *                   type: string
  *                 data:
  *                   type: array
  *                   items:
  *                     $ref: '#/components/schemas/User'
 *       500:
 *         description: Server error
 */
export const getUsers = async (_req: Request, res: Response) => {
  try {
    const users = await getUsersService();
    res.json(success(users, 'Users fetched'));
  } catch (err) {
    logger.error('Get users error:', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(500).json(fail((err as Error).message));
  }
};

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     parameters:
 *       - in: header
 *         name: x-client-type
 *         schema:
 *           type: string
 *         required: false
 *         description: Set to 'mobile' to use Bearer token in Authorization header (required for mobile clients)
 *     security:
 *       - bearerAuth: []
 *     summary: Get a user by ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: User ID
 *     responses:
 *       200:
 *         description: User found
 *         content:
  *           application/json:
  *             schema:
  *               type: object
  *               properties:
  *                 error:
  *                   type: boolean
  *                 message:
  *                   type: string
  *                 data:
  *                   $ref: '#/components/schemas/User'
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
export const getUser = async (req: Request, res: Response) => {
  try {
    const user = await getUserService(req.params.id);
    if (!user) return res.status(404).json(fail('User not found'));
    res.json(success(user, 'User found'));
  } catch (err) {
    logger.error('Get user error:', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(500).json(fail((err as Error).message));
  }
};

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     parameters:
 *       - in: header
 *         name: x-client-type
 *         schema:
 *           type: string
 *         required: false
 *         description: Set to 'mobile' to use Bearer token in Authorization header (required for mobile clients)
 *     security:
 *       - bearerAuth: []
 *     summary: Update a user
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *     responses:
 *       200:
 *         description: User updated
 *         content:
  *           application/json:
  *             schema:
  *               type: object
  *               properties:
  *                 error:
  *                   type: boolean
  *                 message:
  *                   type: string
  *                 data:
  *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: Invalid input
 *       404:
 *         description: User not found
 */
export const updateUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    const user = await updateUserService(req.params.id, name, email, password);
    if (!user) return res.status(404).json(fail('User not found'));
    res.json(success(user, 'User updated'));
  } catch (err) {
    logger.error('Update user error:', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(400).json(fail((err as Error).message));
  }
};

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     parameters:
 *       - in: header
 *         name: x-client-type
 *         schema:
 *           type: string
 *         required: false
 *         description: Set to 'mobile' to use Bearer token in Authorization header (required for mobile clients)
 *     security:
 *       - bearerAuth: []
 *     summary: Delete a user
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: User ID
 *     responses:
 *       200:
 *         description: User deleted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: boolean
 *                 message:
 *                   type: string
 */
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const user = await deleteUserService(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
};
