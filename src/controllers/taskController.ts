/**
 * @swagger
 * components:
 *   schemas:
 *     Task:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         title:
 *           type: string
 *         description:
 *           type: string
 *         status:
 *           type: string
 *           enum: [pending, in_progress, completed]
 *         startDate:
 *           type: string
 *           format: date-time
 *         duration:
 *           type: integer
 *           description: Duration in minutes
 *         assigneeId:
 *           type: string
 *         projectId:
 *           type: string
 *         attachment:
 *           type: string
 *           description: File path or filename
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */
/**
 * @swagger
 * /tasks:
 *   post:
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: x-client-type
 *         schema:
 *           type: string
 *         required: false
 *         description: Set to 'mobile' to use Bearer token in Authorization header (required for mobile clients)
 *         default: mobile
 *     summary: Create a new task
 *     tags: [Tasks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - startDate
 *               - duration
 *               - assigneeId
 *               - projectId
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [pending, in_progress, completed]
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               duration:
 *                 type: integer
 *                 description: Duration in minutes
 *               assigneeId:
 *                 type: string
 *               projectId:
 *                 type: string
 *               attachment:
 *                 type: string
 *                 description: File path or filename
 *     responses:
 *       201:
 *         description: Task created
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
 *                   $ref: '#/components/schemas/Task'
 *       400:
 *         description: Invalid input
 */
/**
 * @swagger
 * /tasks:
 *   get:
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: x-client-type
 *         schema:
 *           type: string
 *         required: false
 *         description: Set to 'mobile' to use Bearer token in Authorization header (required for mobile clients)
 *         default: mobile
 *     summary: Get all tasks
 *     tags: [Tasks]
 *     responses:
 *       200:
 *         description: List of tasks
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
 *                     $ref: '#/components/schemas/Task'
 *       500:
 *         description: Server error
 */
/**
 * @swagger
 * /tasks/{id}:
 *   get:
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: x-client-type
 *         schema:
 *           type: string
 *         required: false
 *         description: Set to 'mobile' to use Bearer token in Authorization header (required for mobile clients)
 *         default: mobile
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Task ID
 *     summary: Get a task by ID
 *     tags: [Tasks]
 *     responses:
 *       200:
 *         description: Task found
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
 *                   $ref: '#/components/schemas/Task'
 *       404:
 *         description: Task not found
 *       500:
 *         description: Server error
 */
/**
 * @swagger
 * /tasks/{id}:
 *   put:
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: x-client-type
 *         schema:
 *           type: string
 *         required: false
 *         description: Set to 'mobile' to use Bearer token in Authorization header (required for mobile clients)
 *         default: mobile
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Task ID
 *     summary: Update a task
 *     tags: [Tasks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [pending, in_progress, completed]
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               duration:
 *                 type: integer
 *                 description: Duration in minutes
 *               assigneeId:
 *                 type: string
 *               projectId:
 *                 type: string
 *               attachment:
 *                 type: string
 *                 description: File path or filename
 *     responses:
 *       200:
 *         description: Task updated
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
 *                   $ref: '#/components/schemas/Task'
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Task not found
 */
/**
 * @swagger
 * /tasks/{id}:
 *   delete:
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: x-client-type
 *         schema:
 *           type: string
 *         required: false
 *         description: Set to 'mobile' to use Bearer token in Authorization header (required for mobile clients)
 *         default: mobile
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Task ID
 *     summary: Delete a task
 *     tags: [Tasks]
 *     responses:
 *       200:
 *         description: Task deleted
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
 *         description: Task not found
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
import { Request, Response } from 'express';
import {
  createTaskService,
  getTasksService,
  getTaskService,
  updateTaskService,
  deleteTaskService
} from '@services/taskService';
import { success, fail } from '@utils/response';
import logger from '@utils/logger';

export const createTask = async (req: Request, res: Response) => {
  try {
    const task = await createTaskService(req.body);
    res.status(201).json(success(task, 'Task created'));
  } catch (err) {
    logger.error('Create task error:', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(400).json(fail((err as Error).message));
  }
};

export const getTasks = async (_req: Request, res: Response) => {
  try {
    const tasks = await getTasksService();
    res.json(success(tasks, 'Tasks fetched'));
  } catch (err) {
    logger.error('Get tasks error:', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(500).json(fail((err as Error).message));
  }
};

export const getTask = async (req: Request, res: Response) => {
  try {
    const task = await getTaskService(req.params.id);
    if (!task) return res.status(404).json(fail('Task not found'));
    res.json(success(task, 'Task found'));
  } catch (err) {
    logger.error('Get task error:', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(500).json(fail((err as Error).message));
  }
};

export const updateTask = async (req: Request, res: Response) => {
  try {
    const task = await updateTaskService(req.params.id, req.body);
    if (!task) return res.status(404).json(fail('Task not found'));
    res.json(success(task, 'Task updated'));
  } catch (err) {
    logger.error('Update task error:', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(400).json(fail((err as Error).message));
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  try {
    const task = await deleteTaskService(req.params.id);
    if (!task) return res.status(404).json(fail('Task not found'));
    res.json(success({ message: 'Task deleted' }));
  } catch (err) {
    logger.error('Delete task error:', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(500).json(fail((err as Error).message));
  }
};
