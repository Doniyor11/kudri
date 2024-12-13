import { EnvKeys } from "../constants/env.ts"

export const socket = new WebSocket(EnvKeys.VITE_WS)
