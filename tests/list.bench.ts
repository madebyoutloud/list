import { bench, describe } from 'vitest'
import { List } from '#lib/list'

describe('List', () => {
  bench('unique', () => {
    const list = List.from([1, 5, 4, 2, 3, 2, 1, 5])
    list.unique()
  })

  bench('toUnique', () => {
    const list = List.from([1, 5, 4, 2, 3, 2, 1, 5])
    list.toUnique()
  })
})
