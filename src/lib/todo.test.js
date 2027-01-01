import { describe, expect, it } from 'vitest'
import { clearCompleted, countRemaining, createTask, filterTasks, removeTask, renameTask, searchTasks, toggleTask } from './todo.js'

const tasks = [{ id: 'a', title: 'Học bài', done: false }, { id: 'b', title: 'Đọc sách', done: true }]

describe('createTask — kiểm tra giá trị biên', () => {
  it('từ chối 0 ký tự', () => expect(() => createTask('', 'id')).toThrow())
  it('từ chối chỉ có khoảng trắng', () => expect(() => createTask('   ', 'id')).toThrow())
  it('chấp nhận 1 ký tự', () => expect(createTask('a', 'id')).toEqual({ id: 'id', title: 'a', done: false }))
  it('chấp nhận 100 ký tự', () => expect(createTask('a'.repeat(100), 'id').title).toHaveLength(100))
  it('từ chối 101 ký tự', () => expect(() => createTask('a'.repeat(101), 'id')).toThrow())
  it('loại khoảng trắng ở hai đầu', () => expect(createTask('  Học bài  ', 'id').title).toBe('Học bài'))
})

describe('Các nghiệp vụ Todo', () => {
  it('đánh dấu và bỏ đánh dấu mà không sửa mảng gốc', () => {
    const changed = toggleTask(tasks, 'a')
    expect(changed[0].done).toBe(true)
    expect(toggleTask(changed, 'a')[0].done).toBe(false)
    expect(tasks[0].done).toBe(false)
  })
  it('xóa đúng công việc theo id', () => expect(removeTask(tasks, 'a')).toEqual([tasks[1]]))
  it('lọc tất cả, chưa xong và đã xong', () => {
    expect(filterTasks(tasks, 'all')).toEqual(tasks)
    expect(filterTasks(tasks, 'active')).toEqual([tasks[0]])
    expect(filterTasks(tasks, 'done')).toEqual([tasks[1]])
  })
  it('đếm công việc chưa xong', () => expect(countRemaining(tasks)).toBe(1))
})

describe('renameTask', () => {
  it('đổi tên, giữ nguyên id và trạng thái', () => {
    expect(renameTask(tasks, 'b', '  Việc mới  ')).toEqual([tasks[0], { ...tasks[1], title: 'Việc mới' }])
    expect(tasks[1].title).toBe('Đọc sách')
  })
  it('từ chối tên rỗng và quá dài', () => {
    expect(() => renameTask(tasks, 'a', ' ')).toThrow()
    expect(() => renameTask(tasks, 'a', 'x'.repeat(101))).toThrow()
  })
})

it('xóa riêng các việc đã hoàn thành và giữ mảng gốc', () => {
  expect(clearCompleted(tasks)).toEqual([tasks[0]])
  expect(tasks).toHaveLength(2)
  expect(clearCompleted([tasks[1]])).toEqual([])
})

it('tìm kiếm không phân biệt hoa thường và dấu tiếng Việt', () => {
  expect(searchTasks(tasks, '  HOC BAI ')).toEqual([tasks[0]])
  expect(searchTasks(tasks, 'DOC')).toEqual([tasks[1]])
  expect(searchTasks(tasks, '')).toEqual(tasks)
  expect(searchTasks(tasks, 'xyz')).toEqual([])
})
