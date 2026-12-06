
import { AppDataProvider } from './context/AppDataContext.jsx'
import React from 'react'
import ReactDOM from 'react-dom/client'
import CssBaseline from '@mui/material/CssBaseline'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeProvider.jsx'


ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <ThemeProvider>
            <AppDataProvider>
                <CssBaseline />
                <App />
            </AppDataProvider>
        </ThemeProvider>
    </React.StrictMode>
)
