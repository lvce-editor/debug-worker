import type { DebugId } from '../DebugProviderTypes/DebugProviderTypes.ts'
import type { ExpressionResult } from '../ExpressionResult/ExpressionResult.ts'
import * as Debug from '../Debug/Debug.ts'

export const evaluateWatchExpression = async (debugId: DebugId, callFrameId: string | number, expression: string): Promise<ExpressionResult> => {
  const result = await Debug.evaluate(debugId, expression, callFrameId)
  return result
}
