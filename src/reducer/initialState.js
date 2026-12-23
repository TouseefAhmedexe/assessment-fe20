export const initialState = {
  tasks: [
    {
      id: 1,
      title: 'Set up project structure',
      description: 'Create folders and install dependencies',
      status: 'done',
      priority: 'high',
    },
    {
      id: 2,
      title: 'Build TaskForm component',
      description: 'Form to add new tasks with title, description and priority',
      status: 'in-progress',
      priority: 'high',
    },
    {
      id: 3,
      title: 'Write unit tests',
      description: 'Cover reducer logic with tests',
      status: 'todo',
      priority: 'low',
    },
  ],
  filter: 'all',
}
