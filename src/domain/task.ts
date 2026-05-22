export type TaskStatus = 'pending' | 'running' | 'completed'

export interface Task {
  id: string
  title: string
  status: TaskStatus
  createdAt: number
  elapsedSeconds: number
  startedAt: number | null
  finishedAt: number | null
}

export const createTask = (title: string, now: number): Task => ({
  id: crypto.randomUUID(),
  title: title.trim(),
  status: 'pending',
  createdAt: now,
  elapsedSeconds: 0,
  startedAt: null,
  finishedAt: null,
})

export const startTask = (task: Task, now: number): Task => {
  if (task.status === 'running') return task

  return {
    ...task,
    status: 'running',
    startedAt: now,
    finishedAt: null,
  }
}

export const finishTask = (task: Task, now: number): Task => {
  if (task.status !== 'running' || task.startedAt === null) return task

  return {
    ...task,
    status: 'completed',
    elapsedSeconds: getElapsedSeconds(task, now),
    startedAt: null,
    finishedAt: now,
  }
}

export const getElapsedSeconds = (task: Task, now: number): number => {
  if (task.status !== 'running' || task.startedAt === null) {
    return task.elapsedSeconds
  }

  return task.elapsedSeconds + Math.max(0, Math.floor((now - task.startedAt) / 1000))
}

