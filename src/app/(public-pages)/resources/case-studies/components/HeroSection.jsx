import { Box, Container, Typography, Stack } from '@mui/material';
import { APP_NAME } from '@/app/utils/constants';

export default function HeroSection() {
  return (
    <Box
      sx={{
        bgcolor: 'white',
        py: { xs: 6, md: 10 },
        mb: 6,
        borderBottom: '1px solid',
        borderColor: 'divider',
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
            Success Stories
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '1rem', md: '1.125rem' },
              color: 'text.secondary',
              maxWidth: 700,
            }}
          >
            Discover how companies across industries are transforming their
            hiring processes and building exceptional teams with {APP_NAME}
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
