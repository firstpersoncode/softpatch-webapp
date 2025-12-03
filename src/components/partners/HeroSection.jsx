import { Box, Container, Typography, Stack, Button } from '@mui/material';
import { APP_NAME } from '@/utils/constants';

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
            Partner With Us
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
            Join our growing network of partners and help shape the future of
            talent acquisition. Together, we can create better hiring
            experiences for companies and candidates worldwide.
          </Typography>
          {/* <Button
            variant="contained"
            size="large"
            sx={{
              px: 4,
              py: 1.5,
              fontSize: '1.125rem',
              textTransform: 'none',
            }}
          >
            Become a Partner
          </Button> */}
        </Stack>
      </Container>
    </Box>
  );
}
