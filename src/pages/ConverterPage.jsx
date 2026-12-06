
import { Typography, Stack, Paper } from '@mui/material'

export default function ConverterPage() {
    return (
        <Stack spacing={2}>
            <Typography variant="overline" color="primary">
                THE SMARTER WAY TO CONVERT
            </Typography>

            <Typography variant="h3" fontWeight={700}>
                Currency, made clear.
            </Typography>

            <Typography color="text.secondary">
                Convert currencies with the latest available reference rates.
                Simple, transparent, and always easy to understand.
            </Typography>

            <Paper sx={{ p: 4, mt: 3, borderRadius: 4 }}>
                <Typography variant="h6">
                    Currency converter
                </Typography>
                <Typography color="text.secondary">
                    Your converter interface will be implemented in Commit 5.
                </Typography>
            </Paper>
        </Stack>
    )
}
