import { Box, Container, Typography, Stack } from '@mui/material';

export default function HeroSection() {
  return (
    <Box
      sx={{
        bgcolor: 'white',
        py: { xs: 6, md: 10 },
        mb: 6,
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={3} alignItems="center" textAlign="center">
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
              color: 'text.primary',
            }}
          >
            How can we help you?
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '1rem', md: '1.125rem' },
              color: 'text.secondary',
              maxWidth: 600,
            }}
          >
            Search our knowledge base or browse categories to find answers to
            your questions
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
