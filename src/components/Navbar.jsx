
import {
    AppBar,
    Box,
    IconButton,
    Toolbar,
    Typography,
    Button,
    Container,
} from '@mui/material'
import { LightMode, DarkMode, CurrencyExchange } from '@mui/icons-material'
import { NavLink } from 'react-router-dom'
import { useThemeMode } from '../context/useThemeMode'

const navigation = [
    { label: 'Converter', path: '/' },
    { label: 'Favorites', path: '/favorites' },
    { label: 'History', path: '/history' },
    { label: 'About', path: '/about' },
]

export default function Navbar() {
    const { mode, toggleMode } = useThemeMode()

    return (
        <AppBar
            position="sticky"
            elevation={0}
            color="transparent"
            sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
            <Container maxWidth="lg">
                <Toolbar disableGutters sx={{ gap: 2, minHeight: 76 }}>
                    <CurrencyExchange color="primary" sx={{ fontSize: 34 }} />

                    <Typography
                        variant="h6"
                        fontWeight={800}
                        sx={{ flexGrow: 1, letterSpacing: '-0.5px' }}
                    >
                        Ratewise
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {navigation.map((item) => (
                            <Button
                                key={item.path}
                                component={NavLink}
                                to={item.path}
                                color="inherit"
                                sx={{
                                    borderRadius: 3,
                                    '&.active': {
                                        color: 'primary.main',
                                        backgroundColor: 'action.selected',
                                    },
                                }}
                            >
                                {item.label}
                            </Button>
                        ))}

                        <IconButton
                            onClick={toggleMode}
                            color="inherit"
                            aria-label="Toggle color theme"
                        >
                            {mode === 'dark' ? <LightMode /> : <DarkMode />}
                        </IconButton>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    )
}
