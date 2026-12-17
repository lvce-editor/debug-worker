import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'sample.debug-provider-watch-expression-edit'

// Skip reason: Requires the integrated debugger and its sample debug-provider extension.
export const skip = 1

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, RunAndDebug, SideBar }) => {
  // arrange
  await SideBar.open('Explorer')
  const tmpDir = await FileSystem.getTmpDir()
  const extensionUrl = new URL(`../fixtures/${name}`, import.meta.url).href
  await Extension.addWebExtension(extensionUrl)
  // eslint-disable-next-line e2e/prefer-typed-api -- Workspace.setUri is not typed in the pinned @lvce-editor/test-with-playwright 12.x
  await Command.execute('Workspace.setUri', tmpDir)
  await SideBar.open('Run And Debug')
  const debugButtonOne = Locator('.DebugButton').nth(0)
  await expect(debugButtonOne).toHaveAttribute('title', 'Resume')
  await RunAndDebug.handleClickSectionWatch()
  await RunAndDebug.addWatchExpression('')
  await Command.execute('Run And Debug.handleWatchValueChange', '1 + 1')
  await RunAndDebug.acceptWatchExpressionEdit()
  await RunAndDebug.selectIndex(1)
  const rows = Locator('.DebugRow')
  await expect(rows.nth(1)).toHaveText('1 + 1: 2×')

  // act
  await RunAndDebug.handleRename()

  // assert
  const input = Locator('#WatchExpressionInput')
  await expect(input).toBeVisible()
  await expect(input).toBeFocused()
  await expect(input).toBeFocused()

  // act
  await Command.execute('Run And Debug.handleWatchValueChange', '2 + 2')
  await RunAndDebug.acceptWatchExpressionEdit()

  // assert
  await expect(rows.nth(1)).toHaveText('2 + 2: 4×')
}
