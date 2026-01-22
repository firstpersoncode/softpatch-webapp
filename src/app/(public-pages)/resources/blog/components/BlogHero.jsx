import { Box, Container, Typography, Stack } from '@mui/material';
import { APP_NAME } from '@/app/utils/constants';

export default function BlogHero() {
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
            {APP_NAME} Blog
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '1rem', md: '1.125rem' },
              color: 'text.secondary',
              maxWidth: 700,
            }}
          >
            Insights, tips, and best practices for modern recruiting and talent
            acquisition
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
