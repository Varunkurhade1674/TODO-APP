import { CATEGORIES } from './constants'

export function getCategoryColor(label) {
  return CATEGORIES.find((c) => c.label === label)?.color ?? '#888780'
}

export function formatDate(ts) {
  const diff = Date.now() - ts
  if (diff < 60000)     return 'just now'
  if (diff < 3600000)   return `${Math.floor(diff / 60000)}m ago`
  if (diff < 86400000)  return `${Math.floor(diff / 3600000)}h ago`
  return `${Math.floor(diff / 86400000)}d ago`
}

export function generateId() {
  return Date.now() + Math.random()
}
