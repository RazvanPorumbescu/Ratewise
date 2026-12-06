
import { TextField, MenuItem } from '@mui/material'

export default function CurrencySelect({ label, value, onChange, currencies }) {
    return (
        <TextField
            select
            fullWidth
            label={label}
            value={value}
            onChange={(event) => onChange(event.target.value)}
        >
            {currencies.map((currency) => (
                <MenuItem key={currency.code} value={currency.code}>
                    {currency.code} — {currency.name}
                </MenuItem>
            ))}
        </TextField>
    )
}
