import { useState } from 'react'
import { ADD_TASK } from '../reducer/actionTypes'

function TaskForm({ dispatch }) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (title.trim() === '') {
      setError('Title is required.')
      return
    }
    dispatch({
      type: ADD_TASK,
      payload: {
        id: Date.now(),
        title: title.trim(),
        description: description.trim(),
        status: 'todo',
        priority,
      },
    })
    setTitle('')
    setDescription('')
    setPriority('medium')
    setError('')
    setOpen(false)
  }

  function handleCancel() {
    setTitle('')
    setDescription('')
    setPriority('medium')
    setError('')
    setOpen(false)
  }

  return (
    <div style={styles.wrapper}>
      <button onClick={() => setOpen((v) => !v)} style={styles.toggleBtn}>
        <span style={styles.plusIcon}>{open ? '✕' : '+'}</span>
        {open ? 'Cancel' : 'New Task'}
      </button>

      {open && (
        <form onSubmit={handleSubmit} style={styles.form}>
          {error && (
            <div style={styles.errorBanner}>
              <span>⚠</span> {error}
            </div>
          )}

          <div style={styles.row}>
            <div style={{ ...styles.field, flex: 2 }}>
              <label style={styles.label}>Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => { setTitle(e.target.value); setError('') }}
                placeholder="What needs to be done?"
                autoFocus
              />
            </div>

            <div style={{ ...styles.field, flex: 1 }}>
              <label style={styles.label}>Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🔴 High</option>
              </select>
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more details (optional)"
              rows={3}
            />
          </div>

          <div style={styles.formFooter}>
            <button type="button" onClick={handleCancel} style={styles.cancelBtn}>
              Cancel
            </button>
            <button type="submit" style={styles.submitBtn}>
              + Add Task
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

const styles = {
  wrapper: {
    marginBottom: '20px',
  },
  toggleBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 18px',
    background: 'var(--accent)',
    color: '#fff',
    border: 'none',
    borderRadius: 'var(--radius)',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'background var(--transition)',
  },
  plusIcon: {
    fontSize: '18px',
    lineHeight: '1',
    fontWeight: '400',
  },
  form: {
    marginTop: '10px',
    background: 'var(--bg2)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '18px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  row: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-end',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '12px',
    fontWeight: '600',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.4px',
  },
  formFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '10px',
  },
  cancelBtn: {
    padding: '9px 18px',
    background: 'var(--bg3)',
    color: 'var(--text-muted)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '13px',
    fontWeight: '600',
  },
  submitBtn: {
    padding: '9px 20px',
    background: 'var(--accent)',
    color: '#fff',
    border: 'none',
    borderRadius: 'var(--radius-sm)',
    fontSize: '13px',
    fontWeight: '600',
  },
  errorBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 14px',
    background: 'rgba(239,68,68,0.12)',
    border: '1px solid rgba(239,68,68,0.3)',
    borderRadius: 'var(--radius-sm)',
    color: '#ef4444',
    fontSize: '13px',
  },
}

export default TaskForm
