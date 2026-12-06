
import { Typography, Paper, Stack } from '@mui/material'

export default function AboutPage() {
    return (
        <Stack spacing={2}>
            <Typography variant="overline" color="primary">
                ABOUT RATEWISE
            </Typography>
            <Typography variant="h3" fontWeight={700}>
                Currency, made clear.
            </Typography>
            <Paper sx={{ p: 3, borderRadius: 4 }}>
                <Typography>
                    Ratewise is a currency conversion application built with React
                    and Material UI, using the Frankfurter API.
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 2 }}>
                    Exchange rates are informational and may differ from bank rates.
                </Typography>
            </Paper>
        </Stack>
    )
}
