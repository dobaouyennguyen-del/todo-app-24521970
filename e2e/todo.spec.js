import { test, expect } from '@playwright/test'

test('thêm, hoàn thành và lọc công việc', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Tên công việc').fill('Làm bài CI/CD')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
  await page.getByRole('checkbox', { name: 'Làm bài CI/CD' }).check()
  await expect(page.getByText('Còn 0 việc')).toBeVisible()
  await page.getByRole('button', { name: 'Chưa xong' }).click()
  await expect(page.getByRole('checkbox', { name: 'Làm bài CI/CD' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Đã xong', exact: true }).click()
  await expect(page.getByRole('checkbox', { name: 'Làm bài CI/CD' })).toBeChecked()
})

test('lưu việc và trạng thái qua lần tải lại trang', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Tên công việc').fill('Kiểm tra localStorage')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await page.getByRole('checkbox', { name: 'Kiểm tra localStorage' }).check()
  await page.reload()
  await expect(page.getByRole('checkbox', { name: 'Kiểm tra localStorage' })).toBeChecked()
  await expect(page.getByText('Còn 0 việc')).toBeVisible()
})

test('xóa hàng loạt chỉ các việc đã hoàn thành', async ({ page }) => {
  await page.goto('/')
  for (const title of ['Việc giữ lại', 'Việc đã làm']) {
    await page.getByLabel('Tên công việc').fill(title)
    await page.getByRole('button', { name: 'Thêm', exact: true }).click()
  }
  await page.getByRole('checkbox', { name: 'Việc đã làm' }).check()
  await page.getByRole('button', { name: 'Xóa tất cả đã xong', exact: true }).click()
  await expect(page.getByRole('checkbox', { name: 'Việc giữ lại' })).toBeVisible()
  await expect(page.getByRole('checkbox', { name: 'Việc đã làm' })).toHaveCount(0)
  await page.reload()
  await expect(page.getByRole('checkbox', { name: 'Việc giữ lại' })).toBeVisible()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
})

test('tìm công việc bằng từ khóa không dấu và lọc trạng thái', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Todo App – Công việc của tôi' })).toBeVisible()
  for (const title of ['Học kiểm thử', 'Học GitHub']) {
    await page.getByLabel('Tên công việc').fill(title)
    await page.getByRole('button', { name: 'Thêm', exact: true }).click()
  }
  await page.getByRole('checkbox', { name: 'Học kiểm thử' }).check()
  await page.getByRole('searchbox', { name: 'Tìm công việc' }).fill('KIEM THU')
  await expect(page.getByRole('checkbox', { name: 'Học kiểm thử' })).toBeChecked()
  await expect(page.getByRole('checkbox', { name: 'Học GitHub' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Chưa xong', exact: true }).click()
  await expect(page.getByText('Không tìm thấy công việc phù hợp.')).toBeVisible()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
})
