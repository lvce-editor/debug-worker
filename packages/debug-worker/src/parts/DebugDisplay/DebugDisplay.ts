import type { DebugScope } from '../DebugProviderTypes/DebugProviderTypes.ts'
import * as DebugScopeType from '../DebugScopeType/DebugScopeType.ts'
import * as DebugStrings from '../DebugStrings/DebugStrings.ts'

export const getScopeLabel = (element: Pick<DebugScope, 'name' | 'type'>): string => {
  switch (element.type) {
    case DebugScopeType.Block:
      return DebugStrings.block()
    case DebugScopeType.Catch:
      return DebugStrings.catchScope()
    case DebugScopeType.Closure:
      if (element.name) {
        return DebugStrings.namedClosure(element.name)
      }
      return DebugStrings.closure()
    case DebugScopeType.Eval:
      return DebugStrings.evalScope()
    case DebugScopeType.Global:
      return DebugStrings.global()
    case DebugScopeType.Local:
      return DebugStrings.local()
    case DebugScopeType.Module:
      return DebugStrings.module2()
    case DebugScopeType.Script:
      return DebugStrings.script()
    case DebugScopeType.WasmExpressionStack:
      return DebugStrings.expression()
    case DebugScopeType.With:
      return DebugStrings.withScope()
    default:
      return element.type
  }
}

export { getDebugPausedMessage as getPausedMessage } from '../GetDebugPausedMessage/GetDebugPausedMessage.ts'
