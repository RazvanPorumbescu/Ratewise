
import { Button, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
    return (
        <Stack spacing={2} alignItems="center" textAlign="center" sx={{ py: 8 }}>
            <Typography variant="h1" fontWeight={800} color="primary">
                404
            </Typography>
            <Typography variant="h4">
                Page not found
            </Typography>
            <Typography color="text.secondary">
                The page you are looking for does not exist.
            </Typography>
            <Button component={Link} to="/" variant="contained">
                Back to converter
            </Button>
        </Stack>
    )
}
