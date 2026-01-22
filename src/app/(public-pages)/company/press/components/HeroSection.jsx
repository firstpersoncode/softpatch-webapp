import { Box, Container, Typography, Stack } from '@mui/material';
import { APP_NAME } from '@/app/utils/constants';

export default function HeroSection() {
  return (
    <Box
      sx={{
        bgcolor: 'white',
        py: { xs: 8, md: 12 },
        mb: 6,
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={4} alignItems="center" textAlign="center">
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontWeight: 700,
              color: 'text.primary',
            }}
          >
            Press & Media
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '1.125rem', md: '1.25rem' },
              color: 'text.secondary',
              maxWidth: 700,
              lineHeight: 1.7,
            }}
          >
            Get the latest news, updates, and press releases from {APP_NAME}.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
