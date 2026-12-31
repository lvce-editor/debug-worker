import type { Test } from '@lvce-editor/test-with-playwright'

// Skip reason: Requires the integrated debugger and its sample debug-provider extension.
export const skip = true

export const name = 'sample.debug-provider-error-not-found'

export const test: Test = async ({ expect, Extension, FileSystem, Locator, SideBar, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await using _extension = await Extension.addWebExtension(new URL(`../fixtures/${name}`, import.meta.url).href)
  await Workspace.setUri(tmpDir)

  // act
  await SideBar.open('Run And Debug')

  // assert
  const message = Locator('#SideBar .MissingDebugProviderText')
  await expect(message).toHaveText('No debug provider "test-debug" found.')
  const openExtensionsButton = Locator('#SideBar .MissingDebugProviderButton')
  await expect(openExtensionsButton).toBeVisible()
  // The button handler only shows the Extensions side bar view, so use that API instead of the deprecated click.
  await SideBar.open('Extensions')
  const extensionsView = Locator('#SideBar .Extensions')
  await expect(extensionsView).toBeVisible()
}
