import type { Factory, MaybeFactory } from './types.js'

export interface List<T = any> {
  filter<S extends T>(predicate: (value: T, index: number, array: T[]) => value is S, thisArg?: any): List<S>
  filter(predicate: (value: T, index: number, array: T[]) => unknown, thisArg?: any): List<T>
  map<U>(callbackfn: (value: T, index: number, array: T[]) => U, thisArg?: any): List<U>
}

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging
export class List<T = any> extends Array<T> {
  declare private generator?: () => T

  /** Returns the first element of the list. */
  get first(): T | undefined {
    return this[0]
  }

  /** Returns the last element of the list. */
  get last(): T | undefined {
    return this[this.length - 1]
  }

  /** Returns whether the list is empty. */
  get isEmpty(): boolean {
    return this.length === 0
  }

  static from<T>(arrayLike: ArrayLike<T>): List<T> {
    return super.from(arrayLike) as List<T>
  }

  /**
   * Creates a List with a generator function, that can be used to generate new items with `create` method.
   */
  static generator<T>(arrayLike: ArrayLike<T>, generator: () => T): List<T> {
    const list = List.from(arrayLike)
    Object.defineProperty(list, 'generator', { value: generator, enumerable: false })

    return list
  }

  /**
   * Removes item from the list and returns its `index`, or `-1` if not found.
   */
  pull(item: T): number {
    const index = this.indexOf(item)
    index !== -1 && this.splice(index, 1)

    return index
  }

  /**
   * Conditionally pushes an item to the list and returns its `index`, or `-1` if not added.
   */
  pushIf<Conditional>(conditional: Conditional, value: Factory<T, Conditional>, factory: true): number
  pushIf<Conditional>(conditional: Conditional, value: T, factory?: false): number
  pushIf<Conditional>(conditional: Conditional, value: MaybeFactory<T, Conditional>, factory?: boolean): number {
    if (!conditional) {
      return -1
    }

    if (factory) {
      const valueFactory = value as Factory<T, Conditional>
      return this.push(valueFactory(conditional))
    }

    return this.push(value as T)
  }

  /**
   * Adds items to the list and returns the list itself for chaining.
   */
  add(...items: T[]): this {
    this.push(...items)
    return this
  }

  /**
   * Removes items from the list and returns the list itself for chaining.
   */
  remove(...items: T[]): this {
    for (const item of items) {
      this.pull(item)
    }

    return this
  }

  /**
   * Merges items into the list and returns the list itself for chaining.
   */
  merge(items: T[]): this {
    this.push(...items)
    return this
  }

  /**
   * Conditionally adds an item to the list and returns the list itself for chaining.
   */
  addIf<Conditional>(conditional: Conditional, value: Factory<T, Conditional>, factory: true): this
  addIf<Conditional>(conditional: Conditional, value: T, factory?: false): this
  addIf<Conditional>(conditional: Conditional, value: MaybeFactory<T, Conditional>, factory?: boolean): this {
    this.pushIf<Conditional>(conditional, value as T, factory as false)
    return this
  }

  /**
   * Generates a new item using the generator function.
   */
  generate() {
    if (!this.generator) {
      throw new Error('No generator function defined.')
    }

    return this.generator()
  }

  /**
   * Generates a new item and adds it to the list.
   */
  create() {
    this.push(this.generate())
  }

  /**
   * Removes duplicate items from the list.
   */
  unique() {
    for (let i = this.length - 1; i > 0; i--) {
      const item = this[i]!
      if (this.indexOf(item) !== i) {
        this.splice(i, 1)
      }
    }

    return this
  }

  /**
   * Returns a new array with all unique items.
   */
  toUnique() {
    return this.filter((value, index, array) => array.indexOf(value) === index)
  }

  /**
   * Returns a new array with all non-nullable items.
   */
  toCompact() {
    return this.filter((item): item is NonNullable<T> => {
      return item !== null && item !== undefined
    })
  }

  /**
   * Returns a plain array with all items.
   */
  toArray(): T[] {
    return Array.from(this)
  }
}
