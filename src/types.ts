export type Factory<T, Value = never> = (value: NonNullable<Value>) => T
export type MaybeFactory<T, Value = never> = T | Factory<T, Value>
