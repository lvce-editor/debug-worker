import type { DebugValue } from '../DebugProviderTypes/DebugProviderTypes.ts'
export const getDebugPropertyValueLabelString = (property: DebugValue): string => {
  return `"${property.value as string | number | boolean | undefined | null}"`
}
