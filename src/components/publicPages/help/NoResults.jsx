import { Box, Typography } from '@mui/material';

export default function NoResults({ searchQuery }) {
  return (
    <Box
      sx={{
        textAlign: 'center',
        py: 8,
        mb: 8,
      }}
    >
      <Typography variant="h6" sx={{ color: 'text.secondary' }}>
        No results found for &ldquo;{searchQuery}&rdquo;
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
        Try different keywords or browse our help categories
      </Typography>
    </Box>
  );
}
