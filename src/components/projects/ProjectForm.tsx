import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { STATUSES, PRIORITIES, type ProjectFormData } from '../../lib/types'
import { projectSchema } from '../../lib/schema'
import { Button } from '../ui/Button'

interface Props {
  defaultValues?: Partial<ProjectFormData>
  onSubmit: (data: ProjectFormData) => void
  onCancel: () => void
}

const field = 'block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
const errField = 'border-red-400 focus:ring-red-400'
const label = 'block text-sm font-medium text-gray-700 mb-1'
const errMsg = 'text-xs text-red-600 mt-1'

export function ProjectForm({ defaultValues, onSubmit, onCancel }: Props) {
  const { register, handleSubmit, formState: { errors } } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues,
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="clientName" className={label}>Client Name *</label>
          <input id="clientName" {...register('clientName')} className={`${field} ${errors.clientName ? errField : ''}`} />
          {errors.clientName && <p className={errMsg} role="alert">{errors.clientName.message}</p>}
        </div>
        <div>
          <label htmlFor="projectName" className={label}>Project Name *</label>
          <input id="projectName" {...register('projectName')} className={`${field} ${errors.projectName ? errField : ''}`} />
          {errors.projectName && <p className={errMsg} role="alert">{errors.projectName.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="description" className={label}>Description *</label>
        <textarea id="description" rows={3} {...register('description')} className={`${field} resize-none ${errors.description ? errField : ''}`} />
        {errors.description && <p className={errMsg} role="alert">{errors.description.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="status" className={label}>Status *</label>
          <select id="status" {...register('status')} className={`${field} bg-white ${errors.status ? errField : ''}`}>
            <option value="">Select status…</option>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          {errors.status && <p className={errMsg} role="alert">{errors.status.message}</p>}
        </div>
        <div>
          <label htmlFor="priority" className={label}>Priority *</label>
          <select id="priority" {...register('priority')} className={`${field} bg-white ${errors.priority ? errField : ''}`}>
            <option value="">Select priority…</option>
            {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
          </select>
          {errors.priority && <p className={errMsg} role="alert">{errors.priority.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="startDate" className={label}>Start Date *</label>
          <input type="date" id="startDate" {...register('startDate')} className={`${field} ${errors.startDate ? errField : ''}`} />
          {errors.startDate && <p className={errMsg} role="alert">{errors.startDate.message}</p>}
        </div>
        <div>
          <label htmlFor="dueDate" className={label}>Due Date *</label>
          <input type="date" id="dueDate" {...register('dueDate')} className={`${field} ${errors.dueDate ? errField : ''}`} />
          {errors.dueDate && <p className={errMsg} role="alert">{errors.dueDate.message}</p>}
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save Project</Button>
      </div>
    </form>
  )
}
