import { useState } from 'react'
import { UPDATE_TASK, DELETE_TASK, CHANGE_STATUS, CHANGE_PRIORITY } from '../reducer/actionTypes'

function TaskItem({ task, dispatch }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description)
  const [editError, setEditError] = useState('')

  function handleSave() {
    if (editTitle.trim() === '') {
      setEditError('Title cannot be empty.')
      return
    }
    dispatch({
      type: UPDATE_TASK,
      payload: {
        id: task.id,
        title: editTitle.trim(),
        description: editDescription.trim(),
      },
    })
    setIsEditing(false)
    setEditError('')
  }

  function handleCancel() {
    setEditTitle(task.title)
    setEditDescription(task.description)
    setEditError('')
    setIsEditing(false)
  }

  function handleDelete() {
    dispatch({ type: DELETE_TASK, payload: { id: task.id } })
  }

  function handleStatusChange(e) {
    dispatch({
      type: CHANGE_STATUS,
      payload: { id: task.id, status: e.target.value },
    })
  }

  function handlePriorityChange(e) {
    dispatch({
      type: CHANGE_PRIORITY,
      payload: { id: task.id, priority: e.target.value },
    })
  }

  return (
    <div style={{ ...styles.card, borderLeft: `4px solid ${priorityColor(task.priority)}` }}>
      {isEditing ? (
        <div>
          {editError && <p style={styles.error}>{editError}</p>}
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            style={styles.input}
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            rows={2}
            style={styles.textarea}
          />
          <div style={styles.actions}>
            <button onClick={handleSave} style={styles.saveBtn}>Save</button>
            <button onClick={handleCancel} style={styles.cancelBtn}>Cancel</button>
          </div>
        </div>
      ) : (
        <div>
          <div style={styles.topRow}>
            <h3 style={styles.title}>{task.title}</h3>
            <span style={{ ...styles.statusBadge, backgroundColor: statusColor(task.status) }}>
              {task.status}
            </span>
          </div>

          {task.description && (
            <p style={styles.description}>{task.description}</p>
          )}

          <div style={styles.controls}>
            <div style={styles.selectGroup}>
              <label style={styles.label}>Status</label>
              <select value={task.status} onChange={handleStatusChange} style={styles.select}>
                <option value="todo">Todo</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>

            <div style={styles.selectGroup}>
              <label style={styles.label}>Priority</label>
              <select value={task.priority} onChange={handlePriorityChange} style={styles.select}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div style={styles.actions}>
            <button onClick={() => setIsEditing(true)} style={styles.editBtn}>Edit</button>
            <button onClick={handleDelete} style={styles.deleteBtn}>Delete</button>
          </div>
        </div>
      )}
    </div>
  )
}

function priorityColor(priority) {
  if (priority === 'high') return '#e53935'
  if (priority === 'medium') return '#fb8c00'
  return '#43a047'
}

function statusColor(status) {
  if (status === 'done') return '#43a047'
  if (status === 'in-progress') return '#fb8c00'
  return '#90a4ae'
}

const styles = {
  card: {
    background: '#fff',
    padding: '16px',
    borderRadius: '6px',
    marginBottom: '12px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '6px',
  },
  title: {
    fontSize: '16px',
    fontWeight: 'bold',
  },
  statusBadge: {
    fontSize: '12px',
    color: '#fff',
    padding: '2px 8px',
    borderRadius: '12px',
  },
  description: {
    fontSize: '14px',
    color: '#555',
    marginBottom: '10px',
  },
  controls: {
    display: 'flex',
    gap: '16px',
    marginBottom: '10px',
  },
  selectGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  label: {
    fontSize: '12px',
    fontWeight: 'bold',
    color: '#666',
  },
  select: {
    padding: '4px 8px',
    fontSize: '13px',
    border: '1px solid #ccc',
    borderRadius: '4px',
  },
  actions: {
    display: 'flex',
    gap: '8px',
  },
  editBtn: {
    padding: '6px 14px',
    backgroundColor: '#4a90e2',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '13px',
  },
  deleteBtn: {
    padding: '6px 14px',
    backgroundColor: '#e53935',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '13px',
  },
  saveBtn: {
    padding: '6px 14px',
    backgroundColor: '#43a047',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '13px',
  },
  cancelBtn: {
    padding: '6px 14px',
    backgroundColor: '#90a4ae',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '13px',
  },
  input: {
    width: '100%',
    padding: '8px',
    fontSize: '14px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    marginBottom: '8px',
  },
  textarea: {
    width: '100%',
    padding: '8px',
    fontSize: '14px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    marginBottom: '8px',
    resize: 'vertical',
  },
  error: {
    color: '#e53935',
    fontSize: '13px',
    marginBottom: '8px',
  },
}

export default TaskItem
