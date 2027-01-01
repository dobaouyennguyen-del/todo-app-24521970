import { useEffect, useRef, useState } from 'react'
import { clearCompleted, countRemaining, createTask, filterTasks, removeTask, renameTask, searchTasks, toggleTask } from './lib/todo.js'
import { loadTasks, saveTasks } from './lib/storage.js'

const FILTERS = [['all', 'Tất cả'], ['active', 'Chưa xong'], ['done', 'Đã xong']]

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editError, setEditError] = useState('')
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

  function beginEdit(task) {
    setEditingId(task.id)
    setEditTitle(task.title)
    setEditError('')
  }

  function saveEdit(event) {
    event.preventDefault()
    try {
      // Validate before scheduling state update.
      const updated = renameTask(tasks, editingId, editTitle)
      setTasks(updated)
      setEditingId(null)
      setEditError('')
    } catch (err) {
      setEditError(err.message)
    }
  }

  const visible = searchTasks(filterTasks(tasks, filter), query)
  return (
    <main className="shell">
      <header className="intro">
        <div className="brand-mark" aria-hidden="true">✓</div>
        <div><p className="eyebrow">MY TASKS</p><h1>Todo App – Công việc của tôi</h1><p className="subtitle">Sắp xếp công việc theo cách của bạn.</p></div>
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
        <div className="search-row">
          <label htmlFor="search-task">Tìm công việc</label>
          <div className="input-row">
            <input type="search" id="search-task" placeholder="Nhập từ khóa..." value={query} onChange={event => { setQuery(event.target.value); setEditingId(null) }} />
          </div>
        </div>
        <div className="toolbar">
          <nav aria-label="Lọc công việc" className="filters">
            {FILTERS.map(([value, label]) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => { setFilter(value); setEditingId(null) }}>{label}</button>)}
          </nav>
          <p className="remaining" aria-live="polite">Còn {countRemaining(tasks)} việc</p>
        </div>
        {tasks.some(task => task.done) && <div className="bulk-row">
          <button className="delete bulk-delete" type="button" onClick={() => { setTasks(previous => clearCompleted(previous)); setEditingId(null) }}>Xóa tất cả đã xong</button>
        </div>}
        {visible.length ? <ul className="tasks">
          {visible.map(task => <li key={task.id} className={task.done ? 'task done' : 'task'}>
            {editingId === task.id ? <form className="edit-form" onSubmit={saveEdit} noValidate>
              <label htmlFor="edit-title">Sửa tên công việc</label>
              <div className="input-row">
                <input id="edit-title" autoFocus value={editTitle} onChange={event => { setEditTitle(event.target.value); setEditError('') }} aria-invalid={Boolean(editError)} aria-describedby={editError ? 'edit-error' : undefined} />
                <button className="primary" type="submit">Lưu</button>
                <button className="secondary" type="button" onClick={() => setEditingId(null)}>Hủy</button>
              </div>
              {editError && <p id="edit-error" className="error" role="alert">{editError}</p>}
            </form> : <>
              <label className="task-label"><input type="checkbox" checked={task.done} onChange={() => setTasks(previous => toggleTask(previous, task.id))} /><span>{task.title}</span></label>
              <div className="task-actions">
                <button className="secondary" type="button" onClick={() => beginEdit(task)}>Sửa</button>
                <button className="delete" type="button" onClick={() => setTasks(previous => removeTask(previous, task.id))}>Xóa</button>
              </div>
            </>}
          </li>)}
        </ul> : <div className="empty"><span className="empty-icon" aria-hidden="true">✓</span><p>{query.trim() ? 'Không tìm thấy công việc phù hợp.' : 'Không có công việc nào.'}</p><span>{query.trim() ? 'Thử từ khóa khác hoặc xóa nội dung tìm kiếm.' : filter === 'all' ? 'Thêm một công việc để bắt đầu.' : 'Hãy chọn bộ lọc khác để xem công việc.'}</span></div>}
      </section>
      {new URLSearchParams(window.location.search).get('debug') === '1' && (
        <section className="debug-panel" aria-label="Thử Crashlytics">
          <p>Chỉ dùng để thực hành theo dõi lỗi.</p>
          <button type="button" className="delete" onClick={() => { throw new Error('Lỗi thử Crashlytics') }}>Gây lỗi thử</button>
        </section>
      )}
      <footer>Nguyễn Đỗ Bảo Uyên · 24521970</footer>
    </main>
  )
}
