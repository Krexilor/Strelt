// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useCallback, useEffect, useRef, useState } from "react"

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const STORAGE_SYNC_EVENT = "strelt:storage"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
interface StorageSyncDetail {
    key?: string
}

export interface PersistentStateOptions<T> {
    parse?: (raw: string) => T
    serialize?: (value: T) => string
}

// HELPERS -----------------------------------------------------------------------------------------------------------------------------------------|
function readFromStorage<T>(key: string, defaultValue: T, parse?: (raw: string) => T): T {
    try {
        const raw = window.localStorage.getItem(key)
        if (raw === null) return defaultValue
        return parse ? parse(raw) : (JSON.parse(raw) as T)
    }
    catch {
        return defaultValue
    }
}

export function notifyStorageChange(key?: string): void {
    window.dispatchEvent(new CustomEvent<StorageSyncDetail>(STORAGE_SYNC_EVENT, { detail: { key } }))
}

export function writePersistentValue<T>(key: string, value: T, serialize?: (value: T) => string): void {
    try {
        const encoded = serialize ? serialize(value) : JSON.stringify(value)
        window.localStorage.setItem(key, encoded)
        notifyStorageChange(key)
    }
    catch {
        // Ignore storage errors in restricted contexts
    }
}

export function removePersistentKeys(keys: readonly string[]): void {
    try {
        for (const key of keys) {
            window.localStorage.removeItem(key)
        }
        notifyStorageChange()
    }
    catch {
        // Ignore storage errors in restricted contexts
    }
}

// HOOK --------------------------------------------------------------------------------------------------------------------------------------------|
export function usePersistentState<T>(
    key: string,
    defaultValue: T,
    options?: PersistentStateOptions<T>
): [T, (next: T | ((prev: T) => T)) => void] {
    const [value, setValue] = useState<T>(() => readFromStorage(key, defaultValue, options?.parse))

    const valueRef = useRef(value)
    const defaultValueRef = useRef(defaultValue)
    const parseRef = useRef(options?.parse)
    const serializeRef = useRef(options?.serialize)

    useEffect(() => {
        valueRef.current = value
    }, [value])

    useEffect(() => {
        defaultValueRef.current = defaultValue
        parseRef.current = options?.parse
        serializeRef.current = options?.serialize
    }, [defaultValue, options?.parse, options?.serialize])

    const updateValue = useCallback((next: T | ((prev: T) => T)) => {
        const resolved = typeof next === "function"
            ? (next as (current: T) => T)(valueRef.current)
            : next

        valueRef.current = resolved
        setValue(resolved)
        writePersistentValue(key, resolved, serializeRef.current)
    }, [key])

    useEffect(() => {
        const sync = () => {
            const next = readFromStorage(key, defaultValueRef.current, parseRef.current)
            valueRef.current = next
            setValue(next)
        }

        const handleLocalSync = (event: Event) => {
            const detail = (event as CustomEvent<StorageSyncDetail>).detail
            if (!detail?.key || detail.key === key) {
                sync()
            }
        }

        const handleStorage = (event: StorageEvent) => {
            if (event.key === null || event.key === key) {
                sync()
            }
        }

        window.addEventListener(STORAGE_SYNC_EVENT, handleLocalSync)
        window.addEventListener("storage", handleStorage)

        return () => {
            window.removeEventListener(STORAGE_SYNC_EVENT, handleLocalSync)
            window.removeEventListener("storage", handleStorage)
        }
    }, [key])

    return [value, updateValue]
}
