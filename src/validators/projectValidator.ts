import { z } from 'zod';

export const projectSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(1, 'Description is required'),
  status: z.enum(['active', 'inactive', 'archived']).optional(),
  ownerId: z.string().min(1, 'OwnerId is required'),
});
