function Docs() {
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.mainHeading}>useState vs useReducer</h1>

        <section style={styles.section}>
          <h2 style={styles.sectionHeading}>useState</h2>
          <p style={styles.text}>
            useState is a React hook for managing a single, independent piece of state. You call it
            with an initial value and it returns the current value and a setter function. Each call
            to the setter replaces the previous state with a new value.
          </p>
          <pre style={styles.code}>{`const [count, setCount] = useState(0)

setCount(count + 1)`}</pre>
          <p style={styles.text}>It works well when:</p>
          <ul style={styles.list}>
            <li>The state is a single value like a number, string, or boolean.</li>
            <li>State updates do not depend on each other.</li>
            <li>The component has only a few state variables.</li>
          </ul>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionHeading}>useReducer</h2>
          <p style={styles.text}>
            useReducer is a React hook for managing state through a reducer function. You call it
            with a reducer and an initial state. It returns the current state and a dispatch
            function. To update state you dispatch an action object, and the reducer decides how
            the state changes based on the action type.
          </p>
          <pre style={styles.code}>{`const [state, dispatch] = useReducer(reducer, initialState)

dispatch({ type: 'INCREMENT' })`}</pre>
          <p style={styles.text}>It works well when:</p>
          <ul style={styles.list}>
            <li>Multiple state values are related and updated together.</li>
            <li>The next state depends on the previous state.</li>
            <li>Update logic is complex enough to benefit from being in one place.</li>
            <li>You have many different actions that each update state differently.</li>
          </ul>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionHeading}>Key Differences</h2>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Point</th>
                <th style={styles.th}>useState</th>
                <th style={styles.th}>useReducer</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={styles.td}>How you update state</td>
                <td style={styles.td}>Call a setter with the new value</td>
                <td style={styles.td}>Dispatch an action object</td>
              </tr>
              <tr style={{ backgroundColor: '#f9f9f9' }}>
                <td style={styles.td}>Where update logic lives</td>
                <td style={styles.td}>Inline at the call site</td>
                <td style={styles.td}>Inside the reducer function</td>
              </tr>
              <tr>
                <td style={styles.td}>Best for</td>
                <td style={styles.td}>Simple, independent values</td>
                <td style={styles.td}>Related or complex state</td>
              </tr>
              <tr style={{ backgroundColor: '#f9f9f9' }}>
                <td style={styles.td}>Testability</td>
                <td style={styles.td}>Test the component</td>
                <td style={styles.td}>Test the reducer function directly</td>
              </tr>
              <tr>
                <td style={styles.td}>Boilerplate</td>
                <td style={styles.td}>Minimal</td>
                <td style={styles.td}>More upfront, easier to scale</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionHeading}>How This App Uses useReducer</h2>
          <p style={styles.text}>
            This app manages a task list where each task has a title, description, status, and
            priority. All of these values are part of one state object. Six different actions can
            change that state: ADD_TASK, UPDATE_TASK, DELETE_TASK, CHANGE_STATUS, CHANGE_PRIORITY,
            and SET_FILTER. Putting all of that logic into separate useState calls and setter
            functions would scatter the update logic across the component. With useReducer, every
            update path is in one reducer function and each action type clearly describes what
            changed.
          </p>
          <p style={styles.text}>
            useState is still used inside TaskForm and TaskItem for local form values like the
            text the user is currently typing. Those values are not shared with the rest of the
            app, so they do not belong in the global reducer state.
          </p>
        </section>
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
  mainHeading: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '28px',
    color: '#222',
  },
  section: {
    background: '#fff',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '20px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
  },
  sectionHeading: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '12px',
    color: '#333',
  },
  text: {
    fontSize: '14px',
    lineHeight: '1.7',
    color: '#444',
    marginBottom: '10px',
  },
  list: {
    paddingLeft: '20px',
    fontSize: '14px',
    color: '#444',
    lineHeight: '1.8',
  },
  code: {
    background: '#f0f0f0',
    padding: '12px',
    borderRadius: '4px',
    fontSize: '13px',
    fontFamily: 'monospace',
    marginBottom: '10px',
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '14px',
  },
  th: {
    textAlign: 'left',
    padding: '10px 12px',
    backgroundColor: '#4a90e2',
    color: '#fff',
    fontWeight: 'bold',
  },
  td: {
    padding: '10px 12px',
    borderBottom: '1px solid #e0e0e0',
    color: '#444',
  },
}

export default Docs
