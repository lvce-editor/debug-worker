import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'sample.debug-provider-breakpoints-accessibility'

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
  const debugButtonOne = Locator('.DebugButton').nth(0)
  await expect(debugButtonOne).toHaveAttribute('title', 'Resume')
  const rows = Locator('.DebugRow')
  await expect(rows).toHaveCount(11)
  await expect(rows.nth(0)).toHaveText('Watch')
  await expect(rows.nth(1)).toHaveText('BreakPoints')
  await expect(rows.nth(1)).toHaveAttribute('aria-setsize', '4')
  await expect(rows.nth(1)).toHaveAttribute('aria-posinset', '2')
  // TODO test sub rows accessibility
}
