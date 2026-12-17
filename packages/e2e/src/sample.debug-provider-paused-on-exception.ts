import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'sample.debug-provider-paused-on-exception'

// Skip reason: Requires the integrated debugger and its sample debug-provider extension.
export const skip = 1

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, SideBar }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await Extension.addWebExtension(new URL(`../fixtures/${name}`, import.meta.url).href)
  // eslint-disable-next-line e2e/prefer-typed-api -- Workspace.setUri is not typed in the pinned @lvce-editor/test-with-playwright 12.x
  await Command.execute('Workspace.setUri', tmpDir)

  // act
  await SideBar.open('Run And Debug')

  // assert
  // TODO
  // const debugPausedMessage = Locator('.DebugPausedMessage')
  // await expect(debugPausedMessage).toHaveText('Paused on exception')
  const debugButtonOne = Locator('.DebugButton').nth(0)
  await expect(debugButtonOne).toHaveAttribute('title', 'Resume')
  const rows = Locator('.DebugRow')
  await expect(rows).toHaveCount(11)
  await expect(rows.nth(0)).toHaveText('Watch')
  await expect(rows.nth(1)).toHaveText('BreakPoints')
  await expect(rows.nth(2)).toHaveText('Scope')
  await expect(rows.nth(3)).toHaveText('Local')
  await expect(rows.nth(4)).toHaveText(
    'Exception: Error: oops     at Timeout._onTimeout (/test/index.js:5:11)     at listOnTimeout (node:internal/timers:564:17)     at process.processTimers (node:internal/timers:507:7)',
  )
  await expect(rows.nth(5)).toHaveText('this: undefined')
  await expect(rows.nth(6)).toHaveText('Global')

  // TODO
  // await expect(rows.nth(4)).toHaveText('(anonymous)')
  // await expect(rows.nth(5)).toHaveText('listOnTimeout')
  // await expect(rows.nth(6)).toHaveText('processTimers')/
}
