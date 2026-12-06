

import { Box, Container } from '@mui/material'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                bgcolor: 'background.default',
                color: 'text.primary',
                overflowX: 'hidden',
            }}
        >
            <Navbar />

            <Container
                component="main"
                maxWidth="lg"
                sx={{
                    flex: 1,
                    minWidth: 0,
                    pt: { xs: 4, md: 6 },
                    pb: { xs: 4, md: 6 },
                }}
            >
                <Outlet />
            </Container>

            <Footer />
        </Box>
    )
}
