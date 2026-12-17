import type { DebugRow } from '../DebugRow/DebugRow.ts'
import type { RunAndDebugState } from '../RunAndDebugState/RunAndDebugState.ts'
import * as DebugRowType from '../DebugRowType/DebugRowType.ts'
import { getRunAndDebugVisibleRows } from '../GetRunAndDebugVisibleRows/GetRunAndDebugVisibleRows.ts'
import { getSectionClickHandler } from '../GetSectionClickHandler/GetSectionClickHandler.ts'
import { handleClickScopeValue } from '../HandleClickScopeValue/HandleClickScopeValue.ts'
import * as MouseEventType from '../MouseEventType/MouseEventType.ts'

export const handleArrowRight = async (state: RunAndDebugState): Promise<RunAndDebugState> => {
  const { selectedIndex } = state
  const rows = getRunAndDebugVisibleRows(state)
  const row = rows[selectedIndex] as DebugRow | undefined
  if (row && row.type === DebugRowType.SectionHeading && !row.expanded) {
    const clickHandler = getSectionClickHandler(row.key)
    return clickHandler(state)
  }
  if (row && row.type === DebugRowType.Scope && !row.expanded) {
    return handleClickScopeValue(state, String(selectedIndex), MouseEventType.LeftClick)
  }
  return state
}
