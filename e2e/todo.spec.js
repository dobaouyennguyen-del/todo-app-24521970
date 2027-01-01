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
  await page.getByRole('button', { name: 'Đã xong' }).click()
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
