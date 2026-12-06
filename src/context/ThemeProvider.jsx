
import { useMemo, useState } from 'react'
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles'
import { ThemeContext } from './ThemeContext.js'

export function ThemeProvider({ children }) {
    const [mode, setMode] = useState(
        () => localStorage.getItem('ratewise-theme') || 'dark'
    )

    const toggleMode = () => {
        setMode((current) => {
            const nextMode = current === 'dark' ? 'light' : 'dark'
            localStorage.setItem('ratewise-theme', nextMode)
            return nextMode
        })
    }

    const theme = useMemo(
        () =>
            createTheme({
                palette: {
                    mode,
                    primary: {
                        main: '#75DFC0',
                    },
                    background: {
                        default: mode === 'dark' ? '#0B1421' : '#F4F7FA',
                        paper: mode === 'dark' ? '#142033' : '#FFFFFF',
                    },
                },
                shape: {
                    borderRadius: 16,
                },
                typography: {
                    fontFamily: 'Inter, Arial, sans-serif',
                },
            }),
        [mode]
    )

    const value = useMemo(
        () => ({ mode, toggleMode }),
        [mode]
    )

    return (
        <ThemeContext.Provider value={value}>
            <MuiThemeProvider theme={theme}>
                {children}
            </MuiThemeProvider>
        </ThemeContext.Provider>
    )
}
