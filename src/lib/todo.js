function validatedTitle(title) {
  const trimmed = title.trim()
  if (trimmed.length < 1 || trimmed.length > 100) {
    throw new Error('Tên công việc phải có từ 1 đến 100 ký tự.')
  }
  return trimmed
}

export function createTask(title, id = globalThis.crypto.randomUUID()) {
  return { id, title: validatedTitle(title), done: false }
}

export function toggleTask(tasks, id) {
  return tasks.map(task => task.id === id ? { ...task, done: !task.done } : task)
}

export function removeTask(tasks, id) {
  return tasks.filter(task => task.id !== id)
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter(task => !task.done)
  if (filter === 'done') return tasks.filter(task => task.done)
  return tasks
}

export function countRemaining(tasks) {
  return tasks.filter(task => !task.done).length
}

export function renameTask(tasks, id, title) {
  const trimmed = validatedTitle(title)
  return tasks.map(task => task.id === id ? { ...task, title: trimmed } : task)
}

export function clearCompleted(tasks) {
  return tasks.filter(task => !task.done)
}

function normalizeSearch(text) {
  return text.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/đ/g, 'd')
}

export function searchTasks(tasks, query) {
  const normalized = normalizeSearch(query)
  if (!normalized) return tasks
  return tasks.filter(task => normalizeSearch(task.title).includes(normalized))
}
