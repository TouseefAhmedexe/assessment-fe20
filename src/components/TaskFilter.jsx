import { SET_FILTER } from '../reducer/actionTypes'

function TaskFilter({ currentFilter, dispatch, tasks }) {
  const counts = {
    all: tasks.length,
    todo: tasks.filter((t) => t.status === 'todo').length,
    'in-progress': tasks.filter((t) => t.status === 'in-progress').length,
    done: tasks.filter((t) => t.status === 'done').length,
  }

  const filters = [
    { key: 'all', label: 'All', color: 'var(--accent)', bg: 'var(--accent-light)' },
    { key: 'todo', label: 'Todo', color: 'var(--todo)', bg: 'var(--todo-bg)' },
    { key: 'in-progress', label: 'In Progress', color: 'var(--inprogress)', bg: 'var(--inprogress-bg)' },
    { key: 'done', label: 'Done', color: 'var(--done)', bg: 'var(--done-bg)' },
  ]

  function handleFilter(key) {
    dispatch({ type: SET_FILTER, payload: { filter: key } })
  }

  return (
    <div style={styles.wrapper}>
      {filters.map((f) => {
        const active = currentFilter === f.key
        return (
          <button
            key={f.key}
            onClick={() => handleFilter(f.key)}
            style={{
              ...styles.btn,
              background: active ? f.bg : 'transparent',
              color: active ? f.color : 'var(--text-muted)',
              borderColor: active ? f.color : 'var(--border)',
            }}
          >
            {f.label}
            <span
              style={{
                ...styles.badge,
                background: active ? f.color : 'var(--bg3)',
                color: active ? '#fff' : 'var(--text-muted)',
              }}
            >
              {counts[f.key]}
            </span>
          </button>
        )
      })}
    </div>
  )
}

const styles = {
  wrapper: {
    display: 'flex',
    gap: '8px',
    marginBottom: '16px',
    flexWrap: 'wrap',
  },
  btn: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    padding: '7px 14px',
    border: '1px solid var(--border)',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '600',
    transition: 'background var(--transition), color var(--transition), border-color var(--transition)',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '20px',
    height: '20px',
    padding: '0 6px',
    borderRadius: '10px',
    fontSize: '11px',
    fontWeight: '700',
    transition: 'background var(--transition), color var(--transition)',
  },
}

export default TaskFilter
