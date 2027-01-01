import { expect, it } from 'vitest'
import { countRemaining } from './todo.js'

// Cố ý sai: mảng rỗng phải có 0 việc còn lại, không phải 1.
// Chỉ dùng để minh họa CI thất bại. Không được merge PR này.
it('minh họa kiểm thử cố ý thất bại', () => {
  expect(countRemaining([])).toBe(1)
})
