import { z } from 'zod'
import { STATUSES, PRIORITIES } from './types'

export const projectSchema = z
  .object({
    clientName: z.string().min(1, 'Client name is required'),
    projectName: z.string().min(1, 'Project name is required'),
    description: z.string().min(1, 'Description is required'),
    status: z.enum(STATUSES, { error: 'Status is required' }),
    priority: z.enum(PRIORITIES, { error: 'Priority is required' }),
    startDate: z.string().min(1, 'Start date is required'),
    dueDate: z.string().min(1, 'Due date is required'),
  })
  .refine((d) => !d.startDate || !d.dueDate || d.dueDate >= d.startDate, {
    message: 'Due date cannot be earlier than start date',
    path: ['dueDate'],
  })
