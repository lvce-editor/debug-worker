import type { DebugRow } from '../DebugRow/DebugRow.ts'
import type { RunAndDebugState } from '../RunAndDebugState/RunAndDebugState.ts'
import { addWatchExpression } from '../AddWatchExpression/AddWatchExpression.ts'
import * as DebugRowType from '../DebugRowType/DebugRowType.ts'

export const handleNew = async (state: RunAndDebugState): Promise<RunAndDebugState> => {
  const { selectedIndex, visibleRows } = state
  const row = visibleRows[selectedIndex] as DebugRow | undefined
  if (row && (row.type === DebugRowType.WatchExpression || row.type === DebugRowType.WatchMessage)) {
    return addWatchExpression(state, '')
  }

  return state
}
