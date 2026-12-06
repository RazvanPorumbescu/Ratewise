
import { useCallback, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { AppDataContext } from './appDataContext'

export function AppDataProvider({ children }) {
    const [favorites, setFavorites] = useLocalStorage(
        'ratewise-favorites',
        []
    )

    const [history, setHistory] = useLocalStorage(
        'ratewise-history',
        []
    )

    const addFavorite = useCallback((fromCurrency, toCurrency) => {
        setFavorites((previous) => {
            const exists = previous.some(
                (pair) =>
                    pair.fromCurrency === fromCurrency &&
                    pair.toCurrency === toCurrency
            )

            if (exists) return previous

            return [...previous, { fromCurrency, toCurrency }]
        })
    }, [setFavorites])

    const removeFavorite = useCallback((fromCurrency, toCurrency) => {
        setFavorites((previous) =>
            previous.filter(
                (pair) =>
                    pair.fromCurrency !== fromCurrency ||
                    pair.toCurrency !== toCurrency
            )
        )
    }, [setFavorites])

    const addHistory = useCallback((conversion) => {
        setHistory((previous) => [
            {
                ...conversion,
                id: `${Date.now()}-${Math.random()}`,
                createdAt: new Date().toISOString(),
            },
            ...previous,
        ].slice(0, 50))
    }, [setHistory])

    const clearHistory = useCallback(() => {
        setHistory([])
    }, [setHistory])

    const value = useMemo(() => ({
        favorites,
        history,
        addFavorite,
        removeFavorite,
        addHistory,
        clearHistory,
    }), [
        favorites,
        history,
        addFavorite,
        removeFavorite,
        addHistory,
        clearHistory,
    ])

    return (
        <AppDataContext.Provider value={value}>
            {children}
        </AppDataContext.Provider>
    )
}
