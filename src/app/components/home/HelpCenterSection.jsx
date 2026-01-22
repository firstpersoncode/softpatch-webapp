import { Box, Container, Typography, Grid, Stack } from '@mui/material';
import { APP_NAME, THEME_PRIMARY_COLOR } from '@/app/utils/constants';

// Helper function to convert hex to rgba
const hexToRgba = (hex, alpha) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// Generate theme colors from primary
const PRIMARY_COLOR = THEME_PRIMARY_COLOR;
const PRIMARY_DARK = '#5A7A47';
const PRIMARY_LIGHT = '#8AB86F';

export default function HelpCenterSection() {
  return (
    <Box
      sx={{
        py: { xs: 12, sm: 16 },
        background: 'linear-gradient(180deg, #f8fafc 0%, #e8f0e8 100%)',
        position: 'relative',
      }}
    >
      <Container maxWidth='lg'>
        <Grid container spacing={6} alignItems='center'>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant='h2'
              sx={{
                fontSize: { xs: '2.5rem', sm: '4rem' },
                fontWeight: 900,
                mb: 4,
                background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_DARK} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Need Help?
            </Typography>
            <Typography
              variant='h6'
              sx={{
                color: 'text.secondary',
                lineHeight: 1.9,
                mb: 4,
                fontSize: { xs: '1.05rem', sm: '1.15rem' },
              }}
            >
              Find answers to your questions, explore FAQs, and get support for
              using {APP_NAME}. Our comprehensive help center is designed to
              assist you every step of the way.
            </Typography>
            <Box
              component='a'
              href='/resources'
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_DARK} 100%)`,
                color: 'white',
                px: 5,
                py: 2.5,
                borderRadius: 50,
                fontWeight: 800,
                fontSize: '1.05rem',
                textDecoration: 'none',
                boxShadow: `0 15px 40px ${hexToRgba(PRIMARY_COLOR, 0.3)}`,
                transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                '&:hover': {
                  transform: 'translateY(-5px) scale(1.05)',
                  boxShadow: `0 25px 60px ${hexToRgba(PRIMARY_COLOR, 0.5)}`,
                },
              }}
            >
              Visit Help Center
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                background: 'white',
                border: `2px solid ${hexToRgba(PRIMARY_COLOR, 0.2)}`,
                borderRadius: 5,
                p: 6,
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.5s ease',
                boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
                '&:hover': {
                  transform: 'translateY(-10px)',
                  borderColor: `${hexToRgba(PRIMARY_COLOR, 0.6)}`,
                  boxShadow: `0 25px 70px ${hexToRgba(PRIMARY_COLOR, 0.2)}`,
                },
              }}
            >
              <Stack spacing={3}>
                {['FAQs & Guides', 'Email Support', 'Live Chat Support'].map(
                  (item, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_LIGHT} 100%)`,
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontWeight: 900,
                          fontSize: '1.25rem',
                        }}
                      >
                        ✓
                      </Box>
                      <Typography
                        sx={{
                          color: 'text.primary',
                          fontSize: '1.1rem',
                          fontWeight: 600,
                        }}
                      >
                        {item}
                      </Typography>
                    </Box>
                  )
                )}
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
