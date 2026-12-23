function TaskStats({ tasks, currentFilter, onFilterChange }) {
  const total = tasks.length
  const todo = tasks.filter((t) => t.status === 'todo').length
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length
  const done = tasks.filter((t) => t.status === 'done').length
  const donePercent = total === 0 ? 0 : Math.round((done / total) * 100)

  const cards = [
    { label: 'All Tasks', value: total, filter: 'all', color: 'var(--accent)', bg: 'var(--accent-light)' },
    { label: 'Todo', value: todo, filter: 'todo', color: 'var(--todo)', bg: 'var(--todo-bg)' },
    { label: 'In Progress', value: inProgress, filter: 'in-progress', color: 'var(--inprogress)', bg: 'var(--inprogress-bg)' },
    { label: 'Done', value: done, filter: 'done', color: 'var(--done)', bg: 'var(--done-bg)' },
  ]

  return (
    <div>
      <div style={styles.grid}>
        {cards.map((card) => {
          const active = currentFilter === card.filter
          return (
            <button
              key={card.filter}
              onClick={() => onFilterChange(card.filter)}
              style={{
                ...styles.card,
                borderColor: active ? card.color : 'var(--border)',
                background: active ? card.bg : 'var(--bg2)',
              }}
            >
              <span style={{ ...styles.number, color: card.color }}>{card.value}</span>
              <span style={styles.label}>{card.label}</span>
              {active && <span style={{ ...styles.activeDot, background: card.color }} />}
            </button>
          )
        })}
      </div>

      <div style={styles.progressWrapper}>
        <div style={styles.progressHeader}>
          <span style={styles.progressLabel}>Overall Progress</span>
          <span style={styles.progressPercent}>{donePercent}%</span>
        </div>
        <div style={styles.progressTrack}>
          <div
            style={{
              ...styles.progressFill,
              width: `${donePercent}%`,
            }}
          />
        </div>
        <div style={styles.progressMeta}>
          <span style={{ color: 'var(--done)' }}>{done} done</span>
          <span style={{ color: 'var(--text-muted)' }}>{total - done} remaining</span>
        </div>
      </div>
    </div>
  )
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '10px',
    marginBottom: '16px',
  },
  card: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    padding: '16px 10px',
    borderRadius: 'var(--radius)',
    border: '1px solid var(--border)',
    background: 'var(--bg2)',
    cursor: 'pointer',
    transition: 'border-color var(--transition), background var(--transition)',
    overflow: 'hidden',
  },
  number: {
    fontSize: '28px',
    fontWeight: '700',
    lineHeight: '1',
  },
  label: {
    fontSize: '11px',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    fontWeight: '600',
  },
  activeDot: {
    position: 'absolute',
    bottom: '0',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '40px',
    height: '3px',
    borderRadius: '2px 2px 0 0',
  },
  progressWrapper: {
    background: 'var(--bg2)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '14px 16px',
    marginBottom: '20px',
  },
  progressHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  progressLabel: {
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-muted)',
  },
  progressPercent: {
    fontSize: '13px',
    fontWeight: '700',
    color: 'var(--done)',
  },
  progressTrack: {
    height: '6px',
    background: 'var(--bg3)',
    borderRadius: '3px',
    overflow: 'hidden',
    marginBottom: '8px',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, var(--accent), var(--done))',
    borderRadius: '3px',
    transition: 'width 0.4s ease',
  },
  progressMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '12px',
  },
}

export default TaskStats
