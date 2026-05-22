import './App.css'
import { useTasks } from './application/useTasks'
import { TaskCard } from './components/TaskCard'
import { TaskForm } from './components/TaskForm'
import { localStorageTaskRepository } from './infrastructure/taskStorage'

function App() {
  const { visibleTasks, activeTaskCount, addTask, deleteTask, handleFinish, handleStart } =
    useTasks(localStorageTaskRepository)

  return (
    <main className="app-shell">
      <section className="app-header" aria-labelledby="app-title">
        <div>
          <p className="eyebrow">HU-01</p>
          <h1 id="app-title">Gestión de tareas con temporizador</h1>
        </div>
        <div className="summary" aria-label="Resumen de tareas activas">
          <strong>{activeTaskCount}</strong>
          <span>{activeTaskCount === 1 ? 'tarea activa' : 'tareas activas'}</span>
        </div>
      </section>

      <TaskForm onCreateTask={addTask} />

      <section className="task-list" aria-label="Listado de tareas">
        {visibleTasks.length > 0 ? (
          visibleTasks.map((task) => (
            <TaskCard
              key={task.id}
              id={task.id}
              title={task.title}
              status={task.status}
              elapsedSeconds={task.currentElapsedSeconds}
              finishedAt={task.finishedAt}
              onStart={handleStart}
              onFinish={handleFinish}
              onDelete={deleteTask}
            />
          ))
        ) : (
          <div className="empty-state">
            <h2>No hay tareas todavía</h2>
            <p>Crea una tarea para iniciar su temporizador y guardar el tiempo final.</p>
          </div>
        )}
      </section>
    </main>
  )
}

export default App

