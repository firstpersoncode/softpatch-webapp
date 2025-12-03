import { Box, Typography } from '@mui/material';

export default function NoResults() {
  return (
    <Box
      sx={{
        textAlign: 'center',
        py: 8,
      }}
    >
      <Typography variant="h6" sx={{ color: 'text.secondary' }}>
        No positions found
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
        Try adjusting your filters or check back later for new opportunities
      </Typography>
    </Box>
  );
}
