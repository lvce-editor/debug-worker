import type { DebugValue } from '../DebugProviderTypes/DebugProviderTypes.ts'
export const getDebugPropertyValueLabelBoolean = (property: DebugValue): string => {
  return `${property.value as string | number | boolean | undefined | null}`
}
