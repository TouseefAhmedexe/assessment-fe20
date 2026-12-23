import { SET_FILTER } from '../reducer/actionTypes'

function TaskFilter({ currentFilter, dispatch }) {
  const filters = ['all', 'todo', 'in-progress', 'done']

  function handleFilter(filter) {
    dispatch({ type: SET_FILTER, payload: { filter } })
  }

  return (
    <div style={styles.wrapper}>
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => handleFilter(filter)}
          style={{
            ...styles.btn,
            backgroundColor: currentFilter === filter ? '#4a90e2' : '#e0e0e0',
            color: currentFilter === filter ? '#fff' : '#333',
          }}
        >
          {filter === 'all' ? 'All' : filter === 'in-progress' ? 'In Progress' : filter.charAt(0).toUpperCase() + filter.slice(1)}
        </button>
      ))}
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
    padding: '6px 16px',
    border: 'none',
    borderRadius: '20px',
    fontSize: '13px',
    cursor: 'pointer',
  },
}

export default TaskFilter
