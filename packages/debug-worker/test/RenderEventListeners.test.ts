import { test, expect } from '@jest/globals'
import { renderEventListeners } from '../src/parts/RenderEventListeners/RenderEventListeners.ts'

test('renderEventListeners', () => {
  const eventListeners = renderEventListeners()
  expect(eventListeners[0]).toMatchObject({
    name: expect.any(String),
    params: ['handleClickDebugButton', 'event.target.name'],
  })
})

test('renderEventListeners registers each listener once', () => {
  const names = renderEventListeners().map((eventListener) => eventListener.name)
  expect(names.filter((name) => name === 'handleClickSectionBreakPoints')).toHaveLength(1)
})
