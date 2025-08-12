/**
 * @swagger
 * components:
 *   schemas:
 *     Project:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         name:
 *           type: string
 *         description:
 *           type: string
 *         status:
 *           type: string
 *           enum: [active, inactive, archived]
 *         ownerId:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */
/**
 * @swagger
 * /projects:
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
 *     summary: Create a new project
 *     tags: [Projects]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *               - ownerId
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [active, inactive, archived]
 *               ownerId:
 *                 type: string
 *     responses:
 *       201:
 *         description: Project created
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
 *                   $ref: '#/components/schemas/Project'
 *       400:
 *         description: Invalid input
 */
/**
 * @swagger
 * /projects:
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
 *     summary: Get all projects
 *     tags: [Projects]
 *     responses:
 *       200:
 *         description: List of projects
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
 *                     $ref: '#/components/schemas/Project'
 *       500:
 *         description: Server error
 */
/**
 * @swagger
 * /projects/{id}:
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
 *         description: Project ID
 *     summary: Get a project by ID
 *     tags: [Projects]
 *     responses:
 *       200:
 *         description: Project found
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
 *                   $ref: '#/components/schemas/Project'
 *       404:
 *         description: Project not found
 *       500:
 *         description: Server error
 */
/**
 * @swagger
 * /projects/{id}:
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
 *         description: Project ID
 *     summary: Update a project
 *     tags: [Projects]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [active, inactive, archived]
 *               ownerId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Project updated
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
 *                   $ref: '#/components/schemas/Project'
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Project not found
 */
/**
 * @swagger
 * /projects/{id}:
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
 *         description: Project ID
 *     summary: Delete a project
 *     tags: [Projects]
 *     responses:
 *       200:
 *         description: Project deleted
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
 *         description: Project not found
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
  createProjectService,
  getProjectsService,
  getProjectService,
  updateProjectService,
  deleteProjectService
} from '@services/projectService';
import { success, fail } from '@utils/response';
import logger from '@utils/logger';

export const createProject = async (req: Request, res: Response) => {
  try {
    const project = await createProjectService(req.body);
    res.status(201).json(success(project, 'Project created'));
  } catch (err) {
    logger.error('Create project error:', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(400).json(fail((err as Error).message));
  }
};

export const getProjects = async (_req: Request, res: Response) => {
  try {
    const projects = await getProjectsService();
    res.json(success(projects, 'Projects fetched'));
  } catch (err) {
    logger.error('Get projects error:', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(500).json(fail((err as Error).message));
  }
};

export const getProject = async (req: Request, res: Response) => {
  try {
    const project = await getProjectService(req.params.id);
    if (!project) return res.status(404).json(fail('Project not found'));
    res.json(success(project, 'Project found'));
  } catch (err) {
    logger.error('Get project error:', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(500).json(fail((err as Error).message));
  }
};

export const updateProject = async (req: Request, res: Response) => {
  try {
    const project = await updateProjectService(req.params.id, req.body);
    if (!project) return res.status(404).json(fail('Project not found'));
    res.json(success(project, 'Project updated'));
  } catch (err) {
    logger.error('Update project error:', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(400).json(fail((err as Error).message));
  }
};

export const deleteProject = async (req: Request, res: Response) => {
  try {
    const project = await deleteProjectService(req.params.id);
    if (!project) return res.status(404).json(fail('Project not found'));
    res.json(success({ message: 'Project deleted' }));
  } catch (err) {
    logger.error('Delete project error:', { error: (err as Error).message, stack: (err as Error).stack });
    res.status(500).json(fail((err as Error).message));
  }
};
