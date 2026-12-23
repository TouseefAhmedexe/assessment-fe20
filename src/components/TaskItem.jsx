import { useState } from 'react'
import { UPDATE_TASK, DELETE_TASK, CHANGE_STATUS, CHANGE_PRIORITY } from '../reducer/actionTypes'

const PRIORITY_MAP = {
  high:   { label: 'High',   color: 'var(--high)',      bg: 'var(--high-bg)' },
  medium: { label: 'Medium', color: 'var(--medium)',    bg: 'var(--medium-bg)' },
  low:    { label: 'Low',    color: 'var(--low)',       bg: 'var(--low-bg)' },
}

const STATUS_MAP = {
  'todo':        { label: 'Todo',        color: 'var(--todo)',       bg: 'var(--todo-bg)' },
  'in-progress': { label: 'In Progress', color: 'var(--inprogress)', bg: 'var(--inprogress-bg)' },
  'done':        { label: 'Done',        color: 'var(--done)',       bg: 'var(--done-bg)' },
}

function TaskItem({ task, dispatch }) {
  const [isEditing, setIsEditing]       = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [editTitle, setEditTitle]       = useState(task.title)
  const [editDesc, setEditDesc]         = useState(task.description)
  const [editError, setEditError]       = useState('')

  const priority = PRIORITY_MAP[task.priority]
  const status   = STATUS_MAP[task.status]

  function handleSave() {
    if (editTitle.trim() === '') {
      setEditError('Title cannot be empty.')
      return
    }
    dispatch({
      type: UPDATE_TASK,
      payload: { id: task.id, title: editTitle.trim(), description: editDesc.trim() },
    })
    setIsEditing(false)
    setEditError('')
  }

  function handleCancelEdit() {
    setEditTitle(task.title)
    setEditDesc(task.description)
    setEditError('')
    setIsEditing(false)
  }

  function handleDelete() {
    dispatch({ type: DELETE_TASK, payload: { id: task.id } })
  }

  function handleStatusChange(e) {
    dispatch({ type: CHANGE_STATUS, payload: { id: task.id, status: e.target.value } })
  }

  function handlePriorityChange(e) {
    dispatch({ type: CHANGE_PRIORITY, payload: { id: task.id, priority: e.target.value } })
  }

  if (confirmDelete) {
    return (
      <div style={{ ...styles.card, borderColor: 'var(--danger)' }}>
        <p style={styles.confirmText}>Delete <strong>"{task.title}"</strong>?</p>
        <div style={styles.confirmActions}>
          <button onClick={handleDelete} style={styles.deleteConfirmBtn}>Yes, Delete</button>
          <button onClick={() => setConfirmDelete(false)} style={styles.cancelBtn}>Keep It</button>
        </div>
      </div>
    )
  }

  if (isEditing) {
    return (
      <div style={styles.card}>
        {editError && <div style={styles.errorBanner}>⚠ {editError}</div>}
        <div style={styles.field}>
          <label style={styles.label}>Title</label>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => { setEditTitle(e.target.value); setEditError('') }}
            autoFocus
          />
        </div>
        <div style={styles.field}>
          <label style={styles.label}>Description</label>
          <textarea
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
            rows={2}
          />
        </div>
        <div style={styles.editFooter}>
          <button onClick={handleCancelEdit} style={styles.cancelBtn}>Cancel</button>
          <button onClick={handleSave} style={styles.saveBtn}>Save Changes</button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ ...styles.card, borderLeftColor: priority.color }}>
      <div style={styles.topRow}>
        <div style={styles.badges}>
          <span style={{ ...styles.badge, color: priority.color, background: priority.bg }}>
            {priority.label}
          </span>
          <span style={{ ...styles.badge, color: status.color, background: status.bg }}>
            {status.label}
          </span>
        </div>
        <div style={styles.cardActions}>
          <button onClick={() => setIsEditing(true)} style={styles.iconBtn} title="Edit">✎</button>
          <button onClick={() => setConfirmDelete(true)} style={{ ...styles.iconBtn, color: 'var(--danger)' }} title="Delete">✕</button>
        </div>
      </div>

      <h3 style={{
        ...styles.title,
        textDecoration: task.status === 'done' ? 'line-through' : 'none',
        color: task.status === 'done' ? 'var(--text-muted)' : 'var(--text)',
      }}>
        {task.title}
      </h3>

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
    </div>
  )
}

const styles = {
  card: {
    background: 'var(--bg2)',
    border: '1px solid var(--border)',
    borderLeft: '4px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '14px 16px',
    marginBottom: '10px',
    transition: 'border-color var(--transition)',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  badges: {
    display: 'flex',
    gap: '6px',
  },
  badge: {
    fontSize: '11px',
    fontWeight: '700',
    padding: '3px 9px',
    borderRadius: '20px',
    textTransform: 'uppercase',
    letterSpacing: '0.4px',
  },
  cardActions: {
    display: 'flex',
    gap: '4px',
  },
  iconBtn: {
    background: 'var(--bg3)',
    border: '1px solid var(--border)',
    color: 'var(--text-muted)',
    borderRadius: 'var(--radius-sm)',
    width: '30px',
    height: '30px',
    fontSize: '15px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'color var(--transition), background var(--transition)',
  },
  title: {
    fontSize: '15px',
    fontWeight: '600',
    marginBottom: '4px',
    transition: 'color var(--transition)',
  },
  description: {
    fontSize: '13px',
    color: 'var(--text-muted)',
    marginBottom: '12px',
    lineHeight: '1.5',
  },
  controls: {
    display: 'flex',
    gap: '12px',
    marginTop: '10px',
  },
  selectGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  label: {
    fontSize: '11px',
    fontWeight: '600',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.4px',
  },
  select: {
    padding: '6px 10px',
    fontSize: '12px',
    width: 'auto',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginBottom: '12px',
  },
  editFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '8px',
  },
  saveBtn: {
    padding: '8px 16px',
    background: 'var(--accent)',
    color: '#fff',
    border: 'none',
    borderRadius: 'var(--radius-sm)',
    fontSize: '13px',
    fontWeight: '600',
  },
  cancelBtn: {
    padding: '8px 16px',
    background: 'var(--bg3)',
    color: 'var(--text-muted)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '13px',
    fontWeight: '600',
  },
  confirmText: {
    fontSize: '14px',
    color: 'var(--text)',
    marginBottom: '14px',
  },
  confirmActions: {
    display: 'flex',
    gap: '8px',
  },
  deleteConfirmBtn: {
    padding: '8px 16px',
    background: 'var(--danger)',
    color: '#fff',
    border: 'none',
    borderRadius: 'var(--radius-sm)',
    fontSize: '13px',
    fontWeight: '600',
  },
  errorBanner: {
    padding: '9px 12px',
    background: 'rgba(239,68,68,0.12)',
    border: '1px solid rgba(239,68,68,0.3)',
    borderRadius: 'var(--radius-sm)',
    color: '#ef4444',
    fontSize: '13px',
    marginBottom: '12px',
  },
}

export default TaskItem
