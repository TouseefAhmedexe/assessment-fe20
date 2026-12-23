import TaskItem from './TaskItem'

const COLUMNS = [
  { key: 'todo',        label: 'Todo',        color: 'var(--todo)',       bg: 'var(--todo-bg)' },
  { key: 'in-progress', label: 'In Progress', color: 'var(--inprogress)', bg: 'var(--inprogress-bg)' },
  { key: 'done',        label: 'Done',        color: 'var(--done)',       bg: 'var(--done-bg)' },
]

function KanbanBoard({ tasks, dispatch }) {
  return (
    <div style={styles.board}>
      {COLUMNS.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.key)
        return (
          <div key={col.key} style={styles.column}>
            <div style={styles.colHeader}>
              <div style={styles.colTitleRow}>
                <span style={{ ...styles.colDot, background: col.color }} />
                <span style={{ ...styles.colLabel, color: col.color }}>{col.label}</span>
              </div>
              <span style={{ ...styles.colCount, background: col.bg, color: col.color }}>
                {colTasks.length}
              </span>
            </div>

            <div style={styles.colBody}>
              {colTasks.length === 0 ? (
                <div style={styles.empty}>
                  <span style={styles.emptyIcon}>○</span>
                  <span style={styles.emptyText}>No tasks</span>
                </div>
              ) : (
                colTasks.map((task) => (
                  <TaskItem key={task.id} task={task} dispatch={dispatch} />
                ))
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

const styles = {
  board: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '14px',
    alignItems: 'start',
  },
  column: {
    background: 'var(--bg2)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    overflow: 'hidden',
  },
  colHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 14px',
    borderBottom: '1px solid var(--border)',
    background: 'var(--bg3)',
  },
  colTitleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  colDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    flexShrink: 0,
  },
  colLabel: {
    fontSize: '13px',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  colCount: {
    fontSize: '11px',
    fontWeight: '700',
    padding: '2px 8px',
    borderRadius: '10px',
  },
  colBody: {
    padding: '10px',
    minHeight: '120px',
  },
  empty: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    padding: '32px 0',
  },
  emptyIcon: {
    fontSize: '22px',
    color: 'var(--border)',
  },
  emptyText: {
    fontSize: '12px',
    color: 'var(--text-muted)',
  },
}

export default KanbanBoard
