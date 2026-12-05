// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import type { Settings } from "../config/settings.ts"
import { DEFAULT_SETTINGS } from "../config/settings.ts"

// SERVICES ----------------------------------------------------------------------------------------------------------------------------------------|
import { settingsBackend } from "./settingsBackend.ts"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
type Listener = () => void

// STATE -------------------------------------------------------------------------------------------------------------------------------------------|
let state: Settings = DEFAULT_SETTINGS
let pendingWrites = 0
let writeQueue: Promise<unknown> = Promise.resolve()

const listeners = new Set<Listener>()

function setState(next: Settings): void {
    state = next
    for (const listener of listeners) {
        listener()
    }
}

function isSame(a: Settings, b: Settings): boolean {
    return (Object.keys(a) as (keyof Settings)[]).every((key) => a[key] === b[key])
}

function enqueue(write: () => Promise<Settings>): void {
    pendingWrites++

    writeQueue = writeQueue
        .then(write)
        .then((saved) => {
            if (pendingWrites === 1 && !isSame(saved, state)) {
                setState(saved)
            }
        })
        .catch((error) => {
            console.error("Failed to save settings", error)
        })
        .finally(() => {
            pendingWrites--
        })
}

// SUBSCRIPTION ------------------------------------------------------------------------------------------------------------------------------------|
export function subscribe(listener: Listener): () => void {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}

export function getSettings(): Settings {
    return state
}

// ACTIONS -----------------------------------------------------------------------------------------------------------------------------------------|
export async function initSettings(): Promise<Settings> {
    try {
        setState(await settingsBackend.load())
    }
    catch (error) {
        console.error("Failed to load settings, using defaults", error)
    }

    return state
}

export function updateSettings(patch: Partial<Settings>): void {
    setState({ ...state, ...patch })
    enqueue(() => settingsBackend.update(patch))
}

export function resetSettings(): void {
    setState(DEFAULT_SETTINGS)
    enqueue(() => settingsBackend.reset())
}
