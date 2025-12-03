'use client';

import { TextField, InputAdornment, Container } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';

export default function BlogSearchBar({ searchQuery, onSearchChange }) {
  return (
    <Container maxWidth="lg" sx={{ mt: -3, mb: 6 }}>
      <TextField
        fullWidth
        placeholder="Search articles..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        sx={{
          maxWidth: 600,
          mx: 'auto',
          display: 'block',
          '& .MuiOutlinedInput-root': {
            bgcolor: 'background.paper',
            borderRadius: 2,
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: 'text.secondary' }} />
            </InputAdornment>
          ),
        }}
      />
    </Container>
  );
}
