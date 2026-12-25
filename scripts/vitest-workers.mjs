import os from 'node:os'

const cpuCount = typeof os.availableParallelism === 'function' ? os.availableParallelism() : os.cpus().length

export const workspaceMaxWorkers = Math.max(1, Math.min(4, Math.floor(cpuCount / 2) || 1))
