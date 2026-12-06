
import { Box, CircularProgress, Paper, Stack, Typography } from '@mui/material'
import { CurrencyExchange } from '@mui/icons-material'

export default function ConversionResult({
                                             amount,
                                             fromCurrency,
                                             toCurrency,
                                             rateData,
                                             loading,
                                             error,
                                         }) {
    const rate = rateData?.rate
    const result = rate ? Number(amount) * rate : null

    const formattedResult = result !== null
        ? new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: toCurrency,
        }).format(result)
        : null

    const formattedDate = rateData?.date
        ? new Intl.DateTimeFormat('en-GB', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            timeZone: 'UTC',
        }).format(new Date(`${rateData.date}T00:00:00Z`))
        : null

    return (
        <Paper sx={{ p: 3, borderRadius: 4 }}>
            <Stack spacing={2}>
                <Box display="flex" alignItems="center" gap={1}>
                    <CurrencyExchange color="primary" />
                    <Typography variant="h6" fontWeight={700}>
                        Conversion result
                    </Typography>
                </Box>

                {loading && (
                    <Box display="flex" alignItems="center" gap={2}>
                        <CircularProgress size={22} />
                        <Typography color="text.secondary">
                            Fetching exchange rate...
                        </Typography>
                    </Box>
                )}

                {!loading && error && (
                    <Typography color="error" role="alert">
                        Unable to retrieve exchange rate: {error}
                    </Typography>
                )}

                {!loading && !error && rateData && (
                    <>
                        <Typography color="text.secondary" variant="body2">
                            {Number(amount).toLocaleString('en-US')} {fromCurrency}
                            {' equals'}
                        </Typography>

                        <Typography
                            variant="h4"
                            fontWeight={800}
                            color="primary"
                        >
                            {formattedResult}
                        </Typography>

                        <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'action.hover' }}>
                            <Typography variant="body2">
                                1 {fromCurrency} = {rate} {toCurrency}
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Exchange rate date: {formattedDate}
                            </Typography>
                        </Box>
                    </>
                )}

                {!loading && !error && !rateData && (
                    <Typography color="text.secondary">
                        Enter an amount and select your currencies to start
                        a conversion.
                    </Typography>
                )}
            </Stack>
        </Paper>
    )
}
