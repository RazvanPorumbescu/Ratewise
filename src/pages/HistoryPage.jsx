
import { Typography, Paper, Stack } from '@mui/material'

export default function HistoryPage() {
    return (
        <Stack spacing={2}>
            <Typography variant="overline" color="primary">
                RECENT ACTIVITY
            </Typography>
            <Typography variant="h3" fontWeight={700}>
                Conversion history
            </Typography>
            <Paper sx={{ p: 3, borderRadius: 4 }}>
                <Typography color="text.secondary">
                    Your recent conversions will appear here.
                </Typography>
            </Paper>
        </Stack>
    )
}
