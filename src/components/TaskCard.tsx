import type { TaskStatus } from '../domain/task'
import { formatSeconds } from '../domain/time'

interface TaskCardProps {
  id: string
  title: string
  status: TaskStatus
  elapsedSeconds: number
  finishedAt: number | null
  onStart(taskId: string): void
  onFinish(taskId: string): void
  onDelete(taskId: string): void
}

const statusLabels: Record<TaskStatus, string> = {
  pending: 'Pendiente',
  running: 'En progreso',
  completed: 'Finalizada',
}

export const TaskCard = ({
  id,
  title,
  status,
  elapsedSeconds,
  finishedAt,
  onStart,
  onFinish,
  onDelete,
}: TaskCardProps) => {
  const isRunning = status === 'running'
  const isCompleted = status === 'completed'

  return (
    <article className={`task-card task-card--${status}`}>
      <div className="task-card__main">
        <span className="task-card__status">{statusLabels[status]}</span>
        <h2>{title}</h2>

        {isCompleted && finishedAt !== null ? (
          <p className="task-card__meta">
            Tiempo guardado el {new Intl.DateTimeFormat('es-CO').format(finishedAt)}
          </p>
        ) : (
          <p className="task-card__meta">Lista para medir el tiempo invertido.</p>
        )}
      </div>

      <div className="task-card__timer" aria-live={isRunning ? 'polite' : 'off'}>
        {formatSeconds(elapsedSeconds)}
      </div>

      <div className="task-card__actions">
        {isRunning ? (
          <button type="button" className="button button--finish" onClick={() => onFinish(id)}>
            Finalizar
          </button>
        ) : (
          <button
            type="button"
            className="button button--start"
            onClick={() => onStart(id)}
            disabled={isCompleted}
          >
            Iniciar
          </button>
        )}

        <button type="button" className="button button--delete" onClick={() => onDelete(id)}>
          Eliminar
        </button>
      </div>
    </article>
  )
}

