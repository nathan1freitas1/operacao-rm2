import type { DataApi } from './api'
import { demoApi } from './demo/demoApi'

// Ponto único de troca: quando o backend definitivo existir, troque `demoApi` pela implementação real.
export const api: DataApi = demoApi
export const IS_DEMO = true
export * from './types'
export { ApiError } from './api'
