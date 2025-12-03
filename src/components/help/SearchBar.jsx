'use client';

import { TextField, InputAdornment, Container, Box } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';

export default function SearchBar({
  searchQuery,
  onSearchChange,
  onCategoryReset,
}) {
  return (
    <Box
      sx={{
        bgcolor: 'white',
        pb: 6,
        mb: 6,
        borderBottom: '1px solid',
        borderColor: 'divider',
        mt: -6,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <TextField
            fullWidth
            placeholder="Search for help..."
            value={searchQuery}
            onChange={(e) => {
              onCategoryReset();
              onSearchChange(e.target.value);
            }}
            sx={{
              maxWidth: 600,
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
        </Box>
      </Container>
    </Box>
  );
}
