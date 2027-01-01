export function createTask(title, id = globalThis.crypto.randomUUID()) {
  const trimmed = title.trim()
  if (trimmed.length < 1 || trimmed.length > 100) {
    throw new Error('Tên công việc phải có từ 1 đến 100 ký tự.')
  }
  return { id, title: trimmed, done: false }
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
