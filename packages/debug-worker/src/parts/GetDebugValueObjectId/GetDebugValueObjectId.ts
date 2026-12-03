import type { DebugProperty } from '../DebugProviderTypes/DebugProviderTypes.ts'
export const getDebugValueObjectId = (child: Pick<DebugProperty, 'object' | 'value'>): string => {
  return child.object?.objectId || child.value?.objectId || ''
}
