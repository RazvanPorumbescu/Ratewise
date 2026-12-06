
import { Box, Paper, Stack, Typography } from '@mui/material'
import { CurrencyExchange } from '@mui/icons-material'

export default function ConversionResult({
                                             amount,
                                             fromCurrency,
                                             toCurrency,
                                             submitted,
                                         }) {
    return (
        <Paper sx={{ p: 3, borderRadius: 4 }}>
            <Stack spacing={2}>
                <Box display="flex" alignItems="center" gap={1}>
                    <CurrencyExchange color="primary" />
                    <Typography variant="h6" fontWeight={700}>
                        Conversion result
                    </Typography>
                </Box>

                {submitted ? (
                    <>
                        <Typography variant="body2" color="text.secondary">
                            Conversion request
                        </Typography>

                        <Typography variant="h4" fontWeight={700}>
                            {Number(amount).toLocaleString('en-US')} {fromCurrency}
                        </Typography>

                        <Typography color="primary" fontWeight={600}>
                            {fromCurrency} → {toCurrency}
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            Your request is ready. Live exchange rates will be
                            available after API integration.
                        </Typography>
                    </>
                ) : (
                    <Typography color="text.secondary">
                        Enter an amount and select your currencies to start
                        a conversion.
                    </Typography>
                )}
            </Stack>
        </Paper>
    )
}
