

import {
    Typography,
    Paper,
    Stack,
    Box,
    Button,
    IconButton,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import SwapHorizIcon from '@mui/icons-material/SwapHoriz'
import { useNavigate } from 'react-router-dom'
import { useAppData } from '../context/useAppData'

export default function FavoritesPage() {
    const { favorites, removeFavorite } = useAppData()
    const navigate = useNavigate()
    const handleUsePair = (pair) => {
        navigate('/', {
            state: {
                fromCurrency: pair.fromCurrency,
                toCurrency: pair.toCurrency,
            },
        })
    }

    return (
        <Stack spacing={2}>
            <Typography variant="overline" color="primary">
                YOUR SHORTLIST
            </Typography>

            <Typography variant="h3" fontWeight={700}>
                Favorite pairs
            </Typography>

            <Typography color="text.secondary">
                Keep your most frequently used currency pairs within easy reach.
            </Typography>

            {favorites.length === 0 ? (
                <Paper sx={{ p: 3, borderRadius: 4 }}>
                    <Typography color="text.secondary">
                        No favorite pairs yet. Save a currency pair from the converter.
                    </Typography>
                </Paper>
            ) : (
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: 'repeat(2, 1fr)',
                        },
                        gap: 2,
                    }}
                >
                    {favorites.map((pair) => (
                        <Paper
                            key={`${pair.fromCurrency}-${pair.toCurrency}`}
                            sx={{ p: 3, borderRadius: 4 }}
                        >
                            <Typography variant="overline" color="text.secondary">
                                CURRENCY PAIR
                            </Typography>

                            <Typography variant="h5" fontWeight={700} sx={{ my: 2 }}>
                                {pair.fromCurrency} → {pair.toCurrency}
                            </Typography>

                            <Stack direction="row" spacing={1} alignItems="center">
                                <Button
                                    size="small"
                                    startIcon={<SwapHorizIcon />}
                                    onClick={() => handleUsePair(pair)}
                                >
                                    Use pair
                                </Button>

                                <IconButton
                                    color="error"
                                    size="small"
                                    aria-label="Remove favorite"
                                    onClick={() =>
                                        removeFavorite(
                                            pair.fromCurrency,
                                            pair.toCurrency
                                        )
                                    }
                                >
                                    <DeleteIcon />
                                </IconButton>
                            </Stack>
                        </Paper>
                    ))}
                </Box>
            )}
        </Stack>
    )
}

