import type { ValuePreview } from '../DebugProviderTypes/DebugProviderTypes.ts'
const getArrayPropertyPreview = (item: Pick<ValuePreview, 'value'>): string => {
  return `"${item.value}"`
}

export const getArrayPropertiesPreview = (properties: readonly Pick<ValuePreview, 'value'>[]): string => {
  const formattedItems = properties.map(getArrayPropertyPreview)
  return formattedItems.join(', ')
}
