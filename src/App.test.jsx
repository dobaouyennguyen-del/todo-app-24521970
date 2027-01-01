import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App.jsx'

beforeEach(() => localStorage.clear())
async function add(user, title) {
  await user.type(screen.getByLabelText('Tên công việc'), title)
  await user.click(screen.getByRole('button', { name: 'Thêm' }))
}

describe('Tích hợp giao diện', () => {
  it('thêm công việc và cập nhật số việc còn lại', async () => {
    const user = userEvent.setup()
    render(<App />)
    await add(user, 'Học kiểm thử')
    expect(screen.getByRole('checkbox', { name: 'Học kiểm thử' })).not.toBeChecked()
    expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
  })
  it('từ chối tên rỗng và không tạo việc', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Thêm' }))
    expect(screen.getByRole('alert')).toHaveTextContent('1 đến 100')
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
  })
  it('đánh dấu, lọc, xóa và cập nhật bộ đếm', async () => {
    const user = userEvent.setup()
    render(<App />)
    await add(user, 'Việc A')
    await user.click(screen.getByRole('checkbox', { name: 'Việc A' }))
    expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Chưa xong' }))
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Đã xong' }))
    expect(screen.getByRole('checkbox', { name: 'Việc A' })).toBeChecked()
    await user.click(screen.getByRole('button', { name: 'Xóa', exact: true }))
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
  })
  it('khôi phục từ localStorage sau khi mount lại', async () => {
    const user = userEvent.setup()
    const view = render(<App />)
    await add(user, 'Việc lưu')
    view.unmount()
    render(<App />)
    expect(screen.getByRole('checkbox', { name: 'Việc lưu' })).toBeInTheDocument()
  })
})

it('đổi tên và lưu công việc sau khi tải lại', async () => {
  const user = userEvent.setup()
  const view = render(<App />)
  await add(user, 'Tên cũ')
  await user.click(screen.getByRole('button', { name: 'Sửa' }))
  const field = screen.getByRole('textbox', { name: 'Sửa tên công việc' })
  await user.clear(field)
  await user.click(screen.getByRole('button', { name: 'Lưu' }))
  expect(screen.getByRole('alert')).toHaveTextContent('1 đến 100')
  await user.type(field, 'Tên mới')
  await user.click(screen.getByRole('button', { name: 'Lưu' }))
  expect(screen.getByRole('checkbox', { name: 'Tên mới' })).toBeInTheDocument()
  view.unmount()
  render(<App />)
  expect(screen.getByRole('checkbox', { name: 'Tên mới' })).toBeInTheDocument()
})

it('xóa tất cả việc đã xong, giữ lại việc chưa xong', async () => {
  const user = userEvent.setup()
  render(<App />)
  await add(user, 'Việc chưa xong')
  await add(user, 'Việc đã xong')
  await user.click(screen.getByRole('checkbox', { name: 'Việc đã xong' }))
  await user.click(screen.getByRole('button', { name: 'Xóa tất cả đã xong' }))
  expect(screen.getByRole('checkbox', { name: 'Việc chưa xong' })).toBeInTheDocument()
  expect(screen.queryByRole('checkbox', { name: 'Việc đã xong' })).not.toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
  expect(JSON.parse(localStorage.getItem('todos'))).toHaveLength(1)
})

it('kết hợp tìm kiếm với bộ lọc trạng thái mà không làm đổi số việc còn lại', async () => {
  const user = userEvent.setup()
  render(<App />)
  await add(user, 'Học Vercel')
  await add(user, 'Học GitHub')
  await user.click(screen.getByRole('checkbox', { name: 'Học Vercel' }))
  const search = screen.getByRole('searchbox', { name: 'Tìm công việc' })
  await user.type(search, 'hoc vercel')
  expect(screen.getByRole('checkbox', { name: 'Học Vercel' })).toBeChecked()
  expect(screen.queryByRole('checkbox', { name: 'Học GitHub' })).not.toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Chưa xong' }))
  expect(screen.getByText('Không tìm thấy công việc phù hợp.')).toBeInTheDocument()
  await user.clear(search)
  expect(screen.getByRole('checkbox', { name: 'Học GitHub' })).toBeInTheDocument()
})
