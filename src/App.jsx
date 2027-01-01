import { useEffect, useRef, useState } from 'react'
import { countRemaining, createTask, filterTasks, removeTask, toggleTask } from './lib/todo.js'
import { loadTasks, saveTasks } from './lib/storage.js'

const FILTERS = [['all', 'Tất cả'], ['active', 'Chưa xong'], ['done', 'Đã xong']]

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState('all')
  const [error, setError] = useState('')
  const input = useRef(null)
  useEffect(() => { saveTasks(tasks) }, [tasks])

  function add(event) {
    event.preventDefault()
    try {
      const task = createTask(title)
      setTasks(previous => [...previous, task])
      setTitle('')
      setError('')
      input.current?.focus()
    } catch (err) {
      setError(err.message)
      input.current?.focus()
    }
  }

  const visible = filterTasks(tasks, filter)
  return (
    <main className="shell">
      <header className="intro">
        <div className="brand-mark" aria-hidden="true">✓</div>
        <div><p className="eyebrow">MY TASKS</p><h1>Todo App</h1><p className="subtitle">Sắp xếp công việc theo cách của bạn.</p></div>
      </header>
      <section className="panel" aria-label="Quản lý công việc">
        <form onSubmit={add} noValidate>
          <label htmlFor="task-title">Tên công việc</label>
          <div className="input-row">
            <input id="task-title" ref={input} value={title} placeholder="Ví dụ: Hoàn thành bài thực hành" onChange={event => { setTitle(event.target.value); setError('') }} aria-invalid={Boolean(error)} aria-describedby={error ? 'task-error' : undefined} />
            <button className="primary" type="submit">Thêm</button>
          </div>
          {error && <p id="task-error" className="error" role="alert">{error}</p>}
        </form>
        <div className="toolbar">
          <nav aria-label="Lọc công việc" className="filters">
            {FILTERS.map(([value, label]) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>)}
          </nav>
          <p className="remaining" aria-live="polite">Còn {countRemaining(tasks)} việc</p>
        </div>
        {visible.length ? <ul className="tasks">
          {visible.map(task => <li key={task.id} className={task.done ? 'task done' : 'task'}>
            <label className="task-label"><input type="checkbox" checked={task.done} onChange={() => setTasks(previous => toggleTask(previous, task.id))} /><span>{task.title}</span></label>
            <button className="delete" type="button" onClick={() => setTasks(previous => removeTask(previous, task.id))}>Xóa</button>
          </li>)}
        </ul> : <div className="empty"><span className="empty-icon" aria-hidden="true">✓</span><p>Không có công việc nào.</p><span>{filter === 'all' ? 'Thêm một công việc để bắt đầu.' : 'Hãy chọn bộ lọc khác để xem công việc.'}</span></div>}
      </section>
      <footer>Nguyễn Đỗ Bảo Uyên · 24521970</footer>
    </main>
  )
}
