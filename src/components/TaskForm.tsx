import { type FormEvent, useState } from 'react'

interface TaskFormProps {
  onCreateTask(title: string): void
}

export const TaskForm = ({ onCreateTask }: TaskFormProps) => {
  const [title, setTitle] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    onCreateTask(title)
    setTitle('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor="task-title">Nueva tarea</label>
      <div className="task-form__controls">
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Ej. Revisar propuesta"
          maxLength={80}
        />
        <button type="submit" disabled={title.trim().length === 0}>
          Crear
        </button>
      </div>
    </form>
  )
}

