import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'sample.debug-provider-scope-accessibility'

// Skip reason: Requires the integrated debugger and its sample debug-provider extension.
export const skip = 1

export const test: Test = async ({ Command, expect, Extension, FileSystem, Locator, SideBar }) => {
  // arrange
  await SideBar.open('Explorer')
  const tmpDir = await FileSystem.getTmpDir()
  const extensionUrl = new URL(`../fixtures/${name}`, import.meta.url).href
  await Extension.addWebExtension(extensionUrl)
  // eslint-disable-next-line e2e/prefer-typed-api -- Workspace.setUri is not typed in the pinned @lvce-editor/test-with-playwright 12.x
  await Command.execute('Workspace.setUri', tmpDir)

  // act
  await SideBar.open('Run And Debug')

  // assert
  const debugButtonOne = Locator('.DebugButton').nth(0)
  await expect(debugButtonOne).toHaveAttribute('title', 'Resume')
  const rows = Locator('.DebugRow')
  await expect(rows).toHaveCount(13)
  await expect(rows.nth(0)).toHaveText('Watch')
  await expect(rows.nth(1)).toHaveText('BreakPoints')
  await expect(rows.nth(2)).toHaveText('Scope')
  await expect(rows.nth(2)).toHaveAttribute('aria-posinset', '3')
  await expect(rows.nth(2)).toHaveAttribute('aria-setsize', '4')
  await expect(rows.nth(2)).toHaveAttribute('aria-expanded', 'true')
  await expect(rows.nth(3)).toHaveText('Local')
  // TODO
  // await expect(rows.nth(3)).toHaveAttribute('aria-posinset', '1')
  // await expect(rows.nth(3)).toHaveAttribute('aria-setsize', '4')
  // await expect(rows.nth(3)).toHaveAttribute('aria-level', '2')
  await expect(rows.nth(3)).toHaveAttribute('aria-expanded', 'true')
  await expect(rows.nth(4)).toHaveText('this: process')
  // TODO
  // await expect(rows.nth(4)).toHaveAttribute('aria-posinset', '2')
  // await expect(rows.nth(4)).toHaveAttribute('aria-setsize', '4')
  // await expect(rows.nth(4)).toHaveAttribute('aria-level', '3')
  await expect(rows.nth(5)).toHaveText('now: 1985388')
  await expect(rows.nth(6)).toHaveText('list: undefined')
  await expect(rows.nth(7)).toHaveText('ranAtLeastOneList: undefined')
  await expect(rows.nth(8)).toHaveText('Closure (getTimerCallbacks)')
  await expect(rows.nth(9)).toHaveText('Closure')

  // TODO
  // await expect(rows.nth(7)).toHaveText('Global')
  // await expect(rows.nth(8)).toHaveText('processTimers')
}
