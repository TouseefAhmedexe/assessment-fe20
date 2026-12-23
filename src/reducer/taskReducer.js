import {
  ADD_TASK,
  UPDATE_TASK,
  DELETE_TASK,
  CHANGE_STATUS,
  CHANGE_PRIORITY,
  SET_FILTER,
} from './actionTypes'

function taskReducer(state, action) {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      }

    case UPDATE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, title: action.payload.title, description: action.payload.description }
            : task
        ),
      }

    case DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload.id),
      }

    case CHANGE_STATUS:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, status: action.payload.status }
            : task
        ),
      }

    case CHANGE_PRIORITY:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, priority: action.payload.priority }
            : task
        ),
      }

    case SET_FILTER:
      return {
        ...state,
        filter: action.payload.filter,
      }

    default:
      return state
  }
}

export default taskReducer
