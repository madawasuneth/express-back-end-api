import { z } from 'zod';

export const taskSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  status: z.enum(['pending', 'in_progress', 'completed']).optional(),
  startDate: z.string().datetime({ message: 'Invalid date format' }),
  duration: z.number().int().min(1, 'Duration must be at least 1 minute'),
  assigneeId: z.string().min(1, 'AssigneeId is required'),
  projectId: z.string().min(1, 'ProjectId is required'),
  attachment: z.string().optional(), // file path or filename
});
