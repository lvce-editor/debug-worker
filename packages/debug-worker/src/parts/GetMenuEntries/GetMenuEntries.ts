import type { MenuEntry } from '../MenuEntry/MenuEntry.ts'
import { getMenuEntriesWatchExpression } from '../GetMenuEntriesWatchExpression/GetMenuEntriesWatchExpression.ts'
import * as MenuEntryId from '../MenuEntryId/MenuEntryId.ts'

export const getMenuEntries = (): readonly Readonly<{ entries: readonly MenuEntry[]; id: number }>[] => {
  return [
    {
      entries: getMenuEntriesWatchExpression(),
      id: MenuEntryId.DebugWatchExpression,
    },
  ]
}
