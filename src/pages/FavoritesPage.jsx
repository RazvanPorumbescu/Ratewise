
import { Typography, Paper, Stack } from '@mui/material'

export default function FavoritesPage() {
    return (
        <Stack spacing={2}>
            <Typography variant="overline" color="primary">
                YOUR SHORTLIST
            </Typography>
            <Typography variant="h3" fontWeight={700}>
                Favorite pairs
            </Typography>
            <Paper sx={{ p: 3, borderRadius: 4 }}>
                <Typography color="text.secondary">
                    Your saved currency pairs will appear here.
                </Typography>
            </Paper>
        </Stack>
    )
}
