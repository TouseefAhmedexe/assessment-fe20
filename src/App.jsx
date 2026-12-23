import { useReducer } from 'react'
import taskReducer from './reducer/taskReducer'
import { initialState } from './reducer/initialState'
import TaskForm from './components/TaskForm'
import TaskItem from './components/TaskItem'
import TaskFilter from './components/TaskFilter'
import TaskStats from './components/TaskStats'

function App() {
  const [state, dispatch] = useReducer(taskReducer, initialState)

  const filteredTasks =
    state.filter === 'all'
      ? state.tasks
      : state.tasks.filter((task) => task.status === state.filter)

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Task Management Dashboard</h1>

        <TaskStats tasks={state.tasks} />

        <TaskForm dispatch={dispatch} />

        <TaskFilter currentFilter={state.filter} dispatch={dispatch} />

        {filteredTasks.length === 0 ? (
          <p style={styles.empty}>No tasks found for this filter.</p>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem key={task.id} task={task} dispatch={dispatch} />
          ))
        )}
      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#f4f6f8',
    padding: '32px 16px',
  },
  container: {
    maxWidth: '720px',
    margin: '0 auto',
  },
  heading: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '24px',
    color: '#222',
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    fontSize: '15px',
    padding: '40px 0',
  },
}

export default App
