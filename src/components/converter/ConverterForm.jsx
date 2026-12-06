
import {
    Box,
    Button,
    IconButton,
    Paper,
    Stack,
    TextField,
    Typography,
} from '@mui/material'

import { SwapVert } from '@mui/icons-material'
import CurrencySelect from './CurrencySelect'

const quickAmounts = [10, 50, 100, 500, 1000]

export default function ConverterForm({
                                          amount,
                                          setAmount,
                                          fromCurrency,
                                          setFromCurrency,
                                          toCurrency,
                                          setToCurrency,
                                          onSwap,
                                          onSubmit,
                                          currencies,
                                          error,
                                      }) {
    return (
        <Paper sx={{ p: { xs: 2.5, sm: 4 }, borderRadius: 4 }}>
            <Stack spacing={3}>
                <Box>
                    <Typography variant="h5" fontWeight={700}>
                        Convert amount
                    </Typography>
                    <Typography color="text.secondary" variant="body2">
                        Choose currencies and enter a value
                    </Typography>
                </Box>

                <TextField
                    fullWidth
                    label="Amount"
                    type="number"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    error={Boolean(error)}
                    helperText={error || 'Enter the amount you want to convert'}
                    slotProps={{
                        htmlInput: {
                            min: 0,
                            step: 'any',
                        },
                    }}
                />

                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: '1fr auto 1fr',
                        },
                        gap: 2,
                        alignItems: 'center',
                    }}
                >
                    <CurrencySelect
                        label="From"
                        value={fromCurrency}
                        onChange={setFromCurrency}
                        currencies={currencies}
                    />

                    <IconButton
                        onClick={onSwap}
                        aria-label="Reverse currency pair"
                        color="primary"
                        sx={{
                            border: 1,
                            borderColor: 'divider',
                            justifySelf: 'center',
                            transform: { xs: 'rotate(90deg)', sm: 'none' },
                        }}
                    >
                        <SwapVert />
                    </IconButton>

                    <CurrencySelect
                        label="To"
                        value={toCurrency}
                        onChange={setToCurrency}
                        currencies={currencies}
                    />
                </Box>

                <Box>
                    <Typography variant="body2" color="text.secondary" mb={1.5}>
                        Quick amounts
                    </Typography>

                    <Stack direction="row" flexWrap="wrap" gap={1}>
                        {quickAmounts.map((value) => (
                            <Button
                                key={value}
                                variant={Number(amount) === value ? 'contained' : 'outlined'}
                                size="small"
                                onClick={() => setAmount(String(value))}
                            >
                                {value.toLocaleString('en-US')}
                            </Button>
                        ))}
                    </Stack>
                </Box>

                <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    onClick={onSubmit}
                    sx={{ py: 1.5, fontWeight: 700 }}
                >
                    Convert now
                </Button>
            </Stack>
        </Paper>
    )
}
