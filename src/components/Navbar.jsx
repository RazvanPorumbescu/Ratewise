
import {
    AppBar,
    Box,
    IconButton,
    Toolbar,
    Typography,
    Button,
    Container,
} from '@mui/material'

import {
    LightMode,
    DarkMode,
    CurrencyExchange,
} from '@mui/icons-material'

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
            position="static"
            elevation={0}
            color="transparent"
            sx={{
                borderBottom: 1,
                borderColor: 'divider',
                bgcolor: 'background.default',
                flexShrink: 0,
            }}
        >
            <Container maxWidth="lg">
                <Toolbar
                    disableGutters
                    sx={{
                        minHeight: { xs: 68, md: 76 },
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: { xs: 1, md: 2 },
                        flexWrap: 'nowrap',
                    }}
                >
                    {/* BRAND */}
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            flexShrink: 0,
                        }}
                    >
                        <CurrencyExchange
                            color="primary"
                            sx={{ fontSize: { xs: 28, md: 34 } }}
                        />

                        <Typography
                            variant="h6"
                            fontWeight={800}
                            sx={{
                                letterSpacing: '-0.5px',
                                whiteSpace: 'nowrap',
                                fontSize: { xs: '1.05rem', md: '1.25rem' },
                            }}
                        >
                            Ratewise
                        </Typography>
                    </Box>

                    {/* NAVIGATION */}
                    <Box
                        component="nav"
                        aria-label="Main navigation"
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: { xs: 0, md: 1 },
                            ml: 'auto',
                        }}
                    >
                        {navigation.map((item) => (
                            <Button
                                key={item.path}
                                component={NavLink}
                                to={item.path}
                                color="inherit"
                                size="small"
                                sx={{
                                    minWidth: 'auto',
                                    px: { xs: 0.8, sm: 1.2, md: 1.5 },
                                    py: 1,
                                    borderRadius: 3,
                                    fontSize: { xs: '0.65rem', sm: '0.75rem' },
                                    fontWeight: 700,
                                    whiteSpace: 'nowrap',
                                    '&.active': {
                                        color: 'primary.main',
                                        backgroundColor: 'action.selected',
                                    },
                                }}
                            >
                                {item.label}
                            </Button>
                        ))}

                        {/* THEME TOGGLE */}
                        <IconButton
                            onClick={toggleMode}
                            color="inherit"
                            aria-label="Toggle color theme"
                            sx={{ ml: { xs: 0.3, md: 1 } }}
                        >
                            {mode === 'dark' ? <LightMode /> : <DarkMode />}
                        </IconButton>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    )
}

