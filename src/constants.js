export const FILTERS = ['All', 'Active', 'Completed']

export const CATEGORIES = [
  { label: 'Work',     color: '#7F77DD' },
  { label: 'Personal', color: '#1D9E75' },
  { label: 'Urgent',   color: '#D85A30' },
]

export const INITIAL_TASKS = [
  { id: 1, text: 'Design the onboarding flow',    completed: false, category: 'Work',     createdAt: Date.now() - 86400000 },
  { id: 2, text: 'Buy groceries for the week',    completed: true,  category: 'Personal', createdAt: Date.now() - 43200000 },
  { id: 3, text: 'Fix the production bug',        completed: false, category: 'Urgent',   createdAt: Date.now() - 3600000  },
  { id: 4, text: 'Read 30 pages of the book',     completed: false, category: 'Personal', createdAt: Date.now()            },
]
