import { useReducer, useState } from 'react'
import taskReducer from './reducer/taskReducer'
import { initialState } from './reducer/initialState'
import { SET_FILTER } from './reducer/actionTypes'
import TaskForm from './components/TaskForm'
import TaskItem from './components/TaskItem'
import TaskFilter from './components/TaskFilter'
import TaskStats from './components/TaskStats'
import KanbanBoard from './components/KanbanBoard'
import Docs from './components/Docs'

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: '▦' },
  { key: 'docs',      label: 'useState vs useReducer', icon: '≡' },
]

function App() {
  const [state, dispatch]   = useReducer(taskReducer, initialState)
  const [page, setPage]     = useState('dashboard')
  const [view, setView]     = useState('list')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  function handleFilterChange(filter) {
    dispatch({ type: SET_FILTER, payload: { filter } })
  }

  const filteredTasks =
    state.filter === 'all'
      ? state.tasks
      : state.tasks.filter((t) => t.status === state.filter)

  return (
    <div style={styles.shell}>
      <aside style={{ ...styles.sidebar, width: sidebarOpen ? '220px' : '56px' }}>
        <div style={styles.sidebarTop}>
          <span style={styles.logo}>{sidebarOpen ? '⬡ TaskFlow' : '⬡'}</span>
          <button onClick={() => setSidebarOpen((v) => !v)} style={styles.collapseBtn}>
            {sidebarOpen ? '‹' : '›'}
          </button>
        </div>

        <nav style={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => setPage(item.key)}
              style={{
                ...styles.navItem,
                background: page === item.key ? 'var(--accent-light)' : 'transparent',
                color: page === item.key ? 'var(--accent)' : 'var(--text-muted)',
                borderLeft: page === item.key ? '3px solid var(--accent)' : '3px solid transparent',
                justifyContent: sidebarOpen ? 'flex-start' : 'center',
              }}
              title={!sidebarOpen ? item.label : ''}
            >
              <span style={styles.navIcon}>{item.icon}</span>
              {sidebarOpen && <span style={styles.navLabel}>{item.label}</span>}
            </button>
          ))}
        </nav>

        {sidebarOpen && (
          <div style={styles.sidebarFooter}>
            <div style={styles.footerStat}>
              <span style={{ color: 'var(--done)' }}>●</span>
              <span>{state.tasks.filter((t) => t.status === 'done').length} done</span>
            </div>
            <div style={styles.footerStat}>
              <span style={{ color: 'var(--inprogress)' }}>●</span>
              <span>{state.tasks.filter((t) => t.status === 'in-progress').length} in progress</span>
            </div>
            <div style={styles.footerStat}>
              <span style={{ color: 'var(--todo)' }}>●</span>
              <span>{state.tasks.filter((t) => t.status === 'todo').length} todo</span>
            </div>
          </div>
        )}
      </aside>

      <div style={styles.main}>
        <header style={styles.header}>
          <div style={styles.headerLeft}>
            <h1 style={styles.pageTitle}>
              {page === 'dashboard' ? 'Dashboard' : 'useState vs useReducer'}
            </h1>
            {page === 'dashboard' && (
              <span style={styles.taskCount}>{state.tasks.length} tasks</span>
            )}
          </div>

          {page === 'dashboard' && (
            <div style={styles.headerRight}>
              <div style={styles.viewToggle}>
                <button
                  onClick={() => setView('list')}
                  style={{
                    ...styles.viewBtn,
                    background: view === 'list' ? 'var(--accent)' : 'var(--bg3)',
                    color: view === 'list' ? '#fff' : 'var(--text-muted)',
                  }}
                  title="List view"
                >
                  ☰ List
                </button>
                <button
                  onClick={() => setView('kanban')}
                  style={{
                    ...styles.viewBtn,
                    background: view === 'kanban' ? 'var(--accent)' : 'var(--bg3)',
                    color: view === 'kanban' ? '#fff' : 'var(--text-muted)',
                  }}
                  title="Kanban view"
                >
                  ▦ Board
                </button>
              </div>
            </div>
          )}
        </header>

        <div style={styles.content}>
          {page === 'docs' ? (
            <Docs />
          ) : (
            <>
              <TaskStats
                tasks={state.tasks}
                currentFilter={state.filter}
                onFilterChange={handleFilterChange}
              />

              <TaskForm dispatch={dispatch} />

              {view === 'list' && (
                <>
                  <TaskFilter
                    currentFilter={state.filter}
                    dispatch={dispatch}
                    tasks={state.tasks}
                  />

                  {filteredTasks.length === 0 ? (
                    <div style={styles.emptyState}>
                      <span style={styles.emptyIcon}>○</span>
                      <p style={styles.emptyTitle}>No tasks here</p>
                      <p style={styles.emptyHint}>Add a new task or change the filter.</p>
                    </div>
                  ) : (
                    filteredTasks.map((task) => (
                      <TaskItem key={task.id} task={task} dispatch={dispatch} />
                    ))
                  )}
                </>
              )}

              {view === 'kanban' && (
                <KanbanBoard tasks={state.tasks} dispatch={dispatch} />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

const styles = {
  shell: {
    display: 'flex',
    minHeight: '100vh',
    background: 'var(--bg)',
  },
  sidebar: {
    flexShrink: 0,
    background: 'var(--bg2)',
    borderRight: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    transition: 'width 0.22s ease',
    overflow: 'hidden',
    position: 'sticky',
    top: 0,
    height: '100vh',
  },
  sidebarTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '18px 14px 14px',
    borderBottom: '1px solid var(--border)',
    gap: '8px',
  },
  logo: {
    fontSize: '15px',
    fontWeight: '700',
    color: 'var(--accent)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
  },
  collapseBtn: {
    background: 'var(--bg3)',
    border: '1px solid var(--border)',
    color: 'var(--text-muted)',
    borderRadius: 'var(--radius-sm)',
    width: '26px',
    height: '26px',
    fontSize: '16px',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    padding: '10px 6px',
    flex: 1,
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 10px',
    border: 'none',
    borderRadius: 'var(--radius-sm)',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background var(--transition), color var(--transition)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
  },
  navIcon: {
    fontSize: '16px',
    flexShrink: 0,
  },
  navLabel: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  sidebarFooter: {
    borderTop: '1px solid var(--border)',
    padding: '12px 14px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  footerStat: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12px',
    color: 'var(--text-muted)',
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '18px 28px',
    borderBottom: '1px solid var(--border)',
    background: 'var(--bg2)',
    position: 'sticky',
    top: 0,
    zIndex: 10,
    gap: '12px',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  pageTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: 'var(--text)',
  },
  taskCount: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    background: 'var(--bg3)',
    border: '1px solid var(--border)',
    padding: '3px 10px',
    borderRadius: '20px',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  viewToggle: {
    display: 'flex',
    gap: '4px',
    background: 'var(--bg3)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    padding: '3px',
  },
  viewBtn: {
    padding: '6px 12px',
    border: 'none',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: '600',
    transition: 'background var(--transition), color var(--transition)',
  },
  content: {
    flex: 1,
    padding: '24px 28px',
    overflowY: 'auto',
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 0',
    gap: '8px',
  },
  emptyIcon: {
    fontSize: '36px',
    color: 'var(--border)',
  },
  emptyTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: 'var(--text-muted)',
  },
  emptyHint: {
    fontSize: '13px',
    color: 'var(--text-muted)',
  },
}

export default App
