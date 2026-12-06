
import { useState } from 'react'
import { Box, Paper, Stack, Typography } from '@mui/material'
import { CalendarMonth, InfoOutlined } from '@mui/icons-material'

import ConverterForm from '../components/converter/ConverterForm'
import ConversionResult from '../components/converter/ConversionResult'
import { currencies } from '../data/currencies'
import useFetch from '../hooks/useFetch'

export default function ConverterPage() {
    const [amount, setAmount] = useState('100')
    const [fromCurrency, setFromCurrency] = useState('EUR')
    const [toCurrency, setToCurrency] = useState('USD')
    const [error, setError] = useState('')
    const [requestUrl, setRequestUrl] = useState(null)

    const {
        data: rateData,
        loading,
        error: apiError,
    } = useFetch(requestUrl)

    const handleAmountChange = (value) => {
        setAmount(value)
        setError('')
    }

    const handleFromChange = (value) => {
        setFromCurrency(value)
        setRequestUrl(null)
        setError('')
    }

    const handleToChange = (value) => {
        setToCurrency(value)
        setRequestUrl(null)
        setError('')
    }

    const handleSwap = () => {
        setFromCurrency(toCurrency)
        setToCurrency(fromCurrency)
        setRequestUrl(null)
        setError('')
    }

    const handleSubmit = () => {
        const numericAmount = Number(amount)

        if (
            !amount.trim() ||
            !Number.isFinite(numericAmount) ||
            numericAmount <= 0
        ) {
            setError('Please enter an amount greater than zero.')
            setRequestUrl(null)
            return
        }

        if (fromCurrency === toCurrency) {
            setError('Please select two different currencies.')
            setRequestUrl(null)
            return
        }

        setError('')

        const url = `https://api.frankfurter.dev/v2/rate/${fromCurrency}/${toCurrency}`

        setRequestUrl(url)
    }

    return (
        <Stack spacing={4}>
            {/* PAGE HEADER */}
            <Box>
                <Typography
                    variant="overline"
                    color="primary"
                    fontWeight={700}
                >
                    THE SMARTER WAY TO CONVERT
                </Typography>

                <Typography
                    variant="h2"
                    fontWeight={800}
                    sx={{
                        fontSize: { xs: '2.3rem', md: '3.2rem' },
                        letterSpacing: '-1.5px',
                        mt: 1,
                    }}
                >
                    Currency, made clear.
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mt: 1, maxWidth: 570, lineHeight: 1.8 }}
                >
                    Convert currencies with transparent reference rates.
                    Simple, reliable, and easy to understand.
                </Typography>
            </Box>

            {/* MAIN CONTENT */}
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        md: '1.4fr 1fr',
                    },
                    gap: 3,
                    alignItems: 'start',
                }}
            >
                {/* LEFT COLUMN */}
                <Stack spacing={3}>
                    <ConverterForm
                        amount={amount}
                        setAmount={handleAmountChange}
                        fromCurrency={fromCurrency}
                        setFromCurrency={handleFromChange}
                        toCurrency={toCurrency}
                        setToCurrency={handleToChange}
                        onSwap={handleSwap}
                        onSubmit={handleSubmit}
                        currencies={currencies}
                        error={error}
                    />

                    <ConversionResult
                        amount={amount}
                        fromCurrency={fromCurrency}
                        toCurrency={toCurrency}
                        rateData={rateData}
                        loading={loading}
                        error={apiError}
                    />
                </Stack>

                {/* RIGHT COLUMN */}
                <Stack spacing={3}>
                    <Paper sx={{ p: 3, borderRadius: 4 }}>
                        <Typography variant="overline" color="primary">
                            A LITTLE MORE CLARITY
                        </Typography>

                        <Typography
                            variant="h5"
                            fontWeight={700}
                            sx={{ mt: 1 }}
                        >
                            Rates you can understand.
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mt: 2, lineHeight: 1.8 }}
                        >
                            Every conversion includes the exchange rate and
                            its effective date, so you know when the reference
                            data was published.
                        </Typography>

                        <Box
                            sx={{
                                mt: 3,
                                p: 2,
                                borderRadius: 3,
                                bgcolor: 'action.hover',
                            }}
                        >
                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                DATA SOURCE
                            </Typography>

                            <Typography fontWeight={700}>
                                Frankfurter API
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Reference exchange rates
                            </Typography>
                        </Box>
                    </Paper>

                    <Paper sx={{ p: 3, borderRadius: 4 }}>
                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1}
                        >
                            <CalendarMonth color="primary" />

                            <Typography fontWeight={700}>
                                Exchange rate information
                            </Typography>
                        </Stack>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 2 }}
                        >
                            Rates are retrieved from the latest available
                            reference data published by Frankfurter.
                        </Typography>
                    </Paper>
                </Stack>
            </Box>

            {/* INFORMATIONAL DISCLAIMER */}
            <Box display="flex" alignItems="flex-start" gap={1}>
                <InfoOutlined
                    color="action"
                    fontSize="small"
                    sx={{ mt: 0.3 }}
                />

                <Typography
                    variant="caption"
                    color="text.secondary"
                >
                    Rates are informational reference rates and may differ
                    from those offered by banks, card providers, or exchange offices.
                </Typography>
            </Box>
        </Stack>
    )
}
