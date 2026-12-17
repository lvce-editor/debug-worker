import type { DebugRow } from '../DebugRow/DebugRow.ts'
import type { RunAndDebugState } from '../RunAndDebugState/RunAndDebugState.ts'
import type { WatchExpression } from '../WatchExpression/WatchExpression.ts'
import * as DebugRowType from '../DebugRowType/DebugRowType.ts'
import { editWatchExpression } from '../EditWatchExpression/EditWatchExpression.ts'
import { getRunAndDebugVisibleRows } from '../GetRunAndDebugVisibleRows/GetRunAndDebugVisibleRows.ts'

export const handleRename = async (state: RunAndDebugState): Promise<RunAndDebugState> => {
  const { selectedIndex, watchExpressions } = state
  const rows = getRunAndDebugVisibleRows(state)
  const row = rows[selectedIndex] as DebugRow | undefined

  if (row && row.type === DebugRowType.WatchExpression && row.index !== undefined) {
    const watchIndex = row.index
    const watchExpression = watchExpressions[watchIndex] as WatchExpression | undefined

    if (watchExpression && !watchExpression.isEditing) {
      return editWatchExpression(state, watchIndex)
    }
  }

  return state
}
