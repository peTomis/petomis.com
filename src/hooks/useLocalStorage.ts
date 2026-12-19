// External libraries
import { Dispatch, SetStateAction, useEffect, useState } from "react"

/**
 * Custom React hook for persisting state to `localStorage`.
 *
 * This hook tries to read an existing value from `localStorage` by the given key
 * on initialization. If the key does not exist, or if an error occurs during retrieval
 * (e.g., due to an invalid format), the provided default value is used instead.
 *
 * Any updates to the state are automatically saved back to `localStorage`. The hook
 * handles serialization and deserialization of the value using JSON format to support
 * more complex data types beyond strings.
 *
 * @param {string} key - The key under which the value is stored in `localStorage`.
 * @param {string} defaultValue - A default value to use if no value is found or if an error occurs.
 * @returns {Array} An array containing the current state value and a setter function,
 *                  similar to the interface provided by React's `useState`.
 *
 * @example
 * const [name, setName] = useLocalStorage('name', 'Anonymous');
 * setName('Alice'); // The value 'Alice' is now persisted in localStorage under the key 'name'.
 */
export function useLocalStorage(
  key: string,
  defaultValue: string
): [string, Dispatch<SetStateAction<string>>] {
  const [value, setValue] = useState<string>(() => {
    // Server render: no visitor storage. (Recent Node versions define a
    // global localStorage of their own, which must not be read here.)
    if (typeof window === "undefined") return defaultValue

    let currentValue: string

    try {
      const storedValue = localStorage.getItem(key)

      if (storedValue == null) {
        return defaultValue
      }

      // Support both JSON-encoded values ("it-IT") and legacy raw strings (it-IT).
      try {
        currentValue = JSON.parse(storedValue)
      } catch {
        currentValue = storedValue
      }

      if (typeof currentValue !== "string") {
        currentValue = defaultValue
      }
    } catch {
      // If an error occurs (e.g., malformed JSON), use the defaultValue.
      currentValue = defaultValue
    }

    return currentValue
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Keep the in-memory preference usable when storage is blocked or full.
    }
  }, [value, key])

  return [value, setValue]
}
