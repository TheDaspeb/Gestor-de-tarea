import type { Task, TaskStatus } from '../domain/task'

const STORAGE_KEY = 'hu-01-tasks'
const statuses: TaskStatus[] = ['pending', 'running', 'completed']

export interface TaskRepository {
  getAll(): Task[]
  saveAll(tasks: Task[]): void
}

const isTask = (value: unknown): value is Task => {
  if (typeof value !== 'object' || value === null) return false

  const task = value as Record<string, unknown>

  return (
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    typeof task.createdAt === 'number' &&
    typeof task.elapsedSeconds === 'number' &&
    statuses.includes(task.status as TaskStatus) &&
    (typeof task.startedAt === 'number' || task.startedAt === null) &&
    (typeof task.finishedAt === 'number' || task.finishedAt === null)
  )
}

export const localStorageTaskRepository: TaskRepository = {
  getAll() {
    const rawTasks = window.localStorage.getItem(STORAGE_KEY)
    if (!rawTasks) return []

    try {
      const parsedTasks: unknown = JSON.parse(rawTasks)
      if (!Array.isArray(parsedTasks)) return []

      return parsedTasks.filter(isTask)
    } catch {
      return []
    }
  },
  saveAll(tasks) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  },
}

