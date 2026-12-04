import type { DebugProperty } from '../DebugProviderTypes/DebugProviderTypes.ts'
import * as DebugValueType from '../DebugValueType/DebugValueType.ts'

export const getDebugValueType = (child: (Pick<DebugProperty, 'value'> & { readonly get?: unknown }) | null | undefined): string => {
  if (!child) {
    return DebugValueType.None
  }
  if (child.value && child.value.type) {
    return child.value.type
  }
  if (child.get) {
    return DebugValueType.Getter
  }
  return DebugValueType.None
}
