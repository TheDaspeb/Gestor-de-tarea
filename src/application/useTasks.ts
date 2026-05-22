import { useEffect, useMemo, useState } from 'react'
import {
  createTask,
  finishTask,
  getElapsedSeconds,
  startTask,
  type Task,
} from '../domain/task'
import type { TaskRepository } from '../infrastructure/taskStorage'

interface UseTasksResult {
  tasks: Task[]
  visibleTasks: Array<Task & { currentElapsedSeconds: number }>
  activeTaskCount: number
  addTask(title: string): void
  deleteTask(taskId: string): void
  handleStart(taskId: string): void
  handleFinish(taskId: string): void
}

export const useTasks = (taskRepository: TaskRepository): UseTasksResult => {
  const [tasks, setTasks] = useState<Task[]>(() => taskRepository.getAll())
  const [now, setNow] = useState(() => Date.now())

  const activeTaskCount = useMemo(
    () => tasks.filter((task) => task.status === 'running').length,
    [tasks],
  )

  useEffect(() => {
    taskRepository.saveAll(tasks)
  }, [taskRepository, tasks])

  useEffect(() => {
    if (activeTaskCount === 0) return

    const intervalId = window.setInterval(() => {
      setNow(Date.now())
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [activeTaskCount])

  const visibleTasks = useMemo(
    () =>
      tasks.map((task) => ({
        ...task,
        currentElapsedSeconds: getElapsedSeconds(task, now),
      })),
    [now, tasks],
  )

  const addTask = (title: string) => {
    const cleanTitle = title.trim()
    if (!cleanTitle) return

    setTasks((currentTasks) => [createTask(cleanTitle, Date.now()), ...currentTasks])
  }

  const deleteTask = (taskId: string) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))
  }

  const handleStart = (taskId: string) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === taskId ? startTask(task, Date.now()) : task)),
    )
  }

  const handleFinish = (taskId: string) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === taskId ? finishTask(task, Date.now()) : task)),
    )
  }

  return {
    tasks,
    visibleTasks,
    activeTaskCount,
    addTask,
    deleteTask,
    handleStart,
    handleFinish,
  }
}

