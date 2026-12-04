import type { DebugValue } from '../DebugProviderTypes/DebugProviderTypes.ts'
export const getDebugPropertyValueLabelCommon = (property: DebugValue, maxDescriptionLength: number): string => {
  const { description } = property
  if (description && description.length > maxDescriptionLength) {
    return description.slice(0, Math.max(0, maxDescriptionLength)) + '...'
  }
  return description as string
}
