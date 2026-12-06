
import { useEffect, useState } from 'react'

export default function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key)

            return item !== null
                ? JSON.parse(item)
                : initialValue
        } catch {
            return initialValue
        }
    })

    useEffect(() => {
        try {
            window.localStorage.setItem(
                key,
                JSON.stringify(storedValue)
            )
        } catch (error) {
            console.error('Unable to save data:', error)
        }
    }, [key, storedValue])

    return [storedValue, setStoredValue]
}
