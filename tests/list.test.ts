import { describe, expect, expectTypeOf, it } from 'vitest'
import { List } from '../src/list.js'

describe('List', () => {
  it('from', async () => {
    const list = List.from([1])

    expect(list).toEqual([1])
    expect(list.constructor).toBe(List)
  })

  it('pull', async () => {
    const list = List.from([1, 2, 3, 4, 5])
    const index = list.pull(3)

    expect(list).toEqual([1, 2, 4, 5])
    expect(list).not.toContain(3)
    expect(index).toBe(2)
  })

  it('add', async () => {
    const list = List.from([1, 2, 3, 4, 5])
    list.add(10)

    expect(list).toEqual([1, 2, 3, 4, 5, 10])
  })

  it('remove', async () => {
    const list = List.from([1, 2, 3])
    list.remove(2)

    expect(list).toEqual([1, 3])
    expect(list).not.toContain(2)
  })

  it('pushIf', async () => {
    const list = List.from([1])
    list.pushIf(false, 2)
    list.pushIf(true, 3)

    expect(list).toEqual([1, 3])
    expect(list).not.toContain(2)
    expect(list).toContain(3)
  })

  it('pushIf factory', async () => {
    const list = List.from([1])
    list.pushIf(true, () => 2, true)
    list.pushIf(3, (value) => value, true)
    list.pushIf(false, () => 4, true)

    expect(list).toEqual([1, 2, 3])
    expect(list).not.toContain(4)
  })

  it('generator', async () => {
    const list = List.generator([], () => ({
      id: Math.random(),
      name: 'Generated',
    }))

    expect(list.length).toBe(0)

    list.create()
    expect(list.length).toBe(1)
    expect(list[0]).toHaveProperty('id')
    expect(list[0]).toHaveProperty('name', 'Generated')
  })

  it('unique', async () => {
    const list = List.from([1, 1, 2, 3, 2])

    expect(list.length).toBe(5)

    const unique = list.unique()
    expect(unique).toEqual([1, 2, 3])
    expect(unique).toBe(list)
  })

  it('toUnique', async () => {
    const list = List.from([1, 1, 2, 3, 2])

    expect(list.length).toBe(5)

    const unique = list.toUnique()
    expect(unique).toEqual([1, 2, 3])
    expect(unique).not.toBe(list)
  })

  it('toCompact', async () => {
    const list = List.from([1, null, 3, undefined, 5])

    expect(list.length).toBe(5)
    expectTypeOf(list).toEqualTypeOf<List<number | null | undefined>>()

    const compacted = list.toCompact()
    expect(compacted).toEqual([1, 3, 5])
    expect(compacted).not.toBe(list)
    expectTypeOf(compacted).toEqualTypeOf<List<number>>()
  })

  it('toArray', async () => {
    const list = List.from([1, 2])

    expect(list.toArray().constructor).toBe(Array)
  })

  it('filter returns list', async () => {
    const list = List.from([1, 2]).filter((item) => item > 1)

    expect(list.constructor).toBe(List)
  })

  it('maps returns list', async () => {
    const list = List.from([1, 2]).map((item) => item * 2)

    expect(list.constructor).toBe(List)
  })
})
