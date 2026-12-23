function TaskStats({ tasks }) {
  const total = tasks.length
  const todo = tasks.filter((t) => t.status === 'todo').length
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length
  const done = tasks.filter((t) => t.status === 'done').length

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <span style={styles.number}>{total}</span>
        <span style={styles.label}>Total</span>
      </div>
      <div style={styles.card}>
        <span style={styles.number}>{todo}</span>
        <span style={styles.label}>Todo</span>
      </div>
      <div style={styles.card}>
        <span style={styles.number}>{inProgress}</span>
        <span style={styles.label}>In Progress</span>
      </div>
      <div style={styles.card}>
        <span style={styles.number}>{done}</span>
        <span style={styles.label}>Done</span>
      </div>
    </div>
  )
}

const styles = {
  wrapper: {
    display: 'flex',
    gap: '12px',
    marginBottom: '24px',
    flexWrap: 'wrap',
  },
  card: {
    flex: '1',
    minWidth: '80px',
    background: '#fff',
    padding: '16px',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
  },
  number: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#4a90e2',
  },
  label: {
    fontSize: '13px',
    color: '#666',
    marginTop: '4px',
  },
}

export default TaskStats
