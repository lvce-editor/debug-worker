import type { CallStackItem } from '../CallStackItem/CallStackItem.ts'
import type { ScopeChainItem } from '../ScopeChainItem/ScopeChainItem.ts'

export type DebugId = string | number

export interface ValuePreview {
  readonly name: string
  readonly type: string
  readonly value?: string
}

export interface DebugValue {
  readonly description?: string
  readonly objectId?: string
  readonly preview?: Readonly<{ description: string; properties: readonly ValuePreview[] }>
  readonly subtype?: string
  readonly type?: string
  readonly value?: unknown
}

export interface DebugProperty {
  readonly get?: DebugValue
  readonly name: string
  readonly object?: DebugValue
  readonly value?: DebugValue
}

export interface DebugProperties {
  readonly result: Readonly<{ result: readonly DebugProperty[] }>
}

export interface DebugScope {
  readonly name?: string
  readonly object: Readonly<{ objectId: string }>
  readonly type: string
}

export interface DebugCallFrame extends CallStackItem {
  readonly callFrameId: string
  readonly scopeChain: readonly DebugScope[]
  readonly this: DebugValue
}

export interface DebugPausedStatus {
  readonly data?: DebugValue
  readonly reason: string
  readonly status?: string
}

export type ScopeCache = Readonly<Record<string, readonly ScopeChainItem[] | undefined>>
