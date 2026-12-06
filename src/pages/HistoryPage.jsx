
import {
    Typography,
    Paper,
    Stack,
    Box,
    Button,
    Divider,
} from '@mui/material'
import { DeleteSweep, CurrencyExchange } from '@mui/icons-material'
import { useAppData } from '../context/useAppData'

export default function HistoryPage() {
    const { history, clearHistory } = useAppData()

    const formatDate = (date) => {
        return new Date(date).toLocaleString()
    }

    return (
        <Stack spacing={2}>
            <Typography variant="overline" color="primary">
                RECENT ACTIVITY
            </Typography>

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                flexWrap="wrap"
                gap={2}
            >
                <Typography variant="h3" fontWeight={700}>
                    Conversion history
                </Typography>

                {history.length > 0 && (
                    <Button
                        color="error"
                        startIcon={<DeleteSweep />}
                        onClick={clearHistory}
                    >
                        Clear history
                    </Button>
                )}
            </Stack>

            {history.length === 0 ? (
                <Paper sx={{ p: 3, borderRadius: 4 }}>
                    <Typography color="text.secondary">
                        Your recent conversions will appear here.
                    </Typography>
                </Paper>
            ) : (
                <Stack spacing={2}>
                    {history.map((item) => (
                        <Paper
                            key={item.id}
                            sx={{ p: 3, borderRadius: 4 }}
                        >
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                gap={2}
                            >
                                <Box>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <CurrencyExchange color="primary" />

                                        <Typography fontWeight={700}>
                                            {item.fromCurrency} → {item.toCurrency}
                                        </Typography>
                                    </Stack>

                                    <Typography
                                        color="text.secondary"
                                        variant="body2"
                                        sx={{ mt: 1 }}
                                    >
                                        {item.amount} {item.fromCurrency} =
                                    </Typography>

                                    <Typography
                                        variant="h5"
                                        color="primary"
                                        fontWeight={700}
                                    >
                                        {Number(item.result).toLocaleString(
                                            undefined,
                                            { maximumFractionDigits: 2 }
                                        )} {item.toCurrency}
                                    </Typography>
                                </Box>

                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    textAlign="right"
                                >
                                    {formatDate(item.createdAt)}
                                </Typography>
                            </Stack>

                            <Divider sx={{ mt: 2 }} />

                            <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ display: 'block', mt: 1 }}
                            >
                                Exchange rate: 1 {item.fromCurrency} = {item.rate} {item.toCurrency}
                            </Typography>
                        </Paper>
                    ))}
                </Stack>
            )}
        </Stack>
    )
}
