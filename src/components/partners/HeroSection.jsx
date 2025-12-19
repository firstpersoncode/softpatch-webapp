import { Box, Container, Typography, Stack, Button, Chip } from '@mui/material';
import { APP_NAME } from '@/utils/constants';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';

export default function HeroSection() {
  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        py: { xs: 12, md: 16 },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
          animation: 'pulse 8s ease-in-out infinite',
        },
        '@keyframes pulse': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.6 },
        },
      }}
    >
      {/* Floating Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: '15%',
          left: '8%',
          width: '120px',
          height: '120px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.25) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 7s ease-in-out infinite',
          '@keyframes float': {
            '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
            '50%': { transform: 'translateY(-30px) translateX(30px)' },
          },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '20%',
          right: '10%',
          width: '180px',
          height: '180px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 9s ease-in-out infinite',
          animationDelay: '1.5s',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Stack spacing={5} alignItems="center" textAlign="center">
          <Chip
            icon={<AutoAwesomeIcon sx={{ fontSize: '1.1rem !important' }} />}
            label="GROW TOGETHER"
            sx={{
              bgcolor: 'rgba(255, 255, 255, 0.25)',
              backdropFilter: 'blur(10px)',
              color: 'white',
              fontWeight: 800,
              fontSize: '0.85rem',
              letterSpacing: '2px',
              border: '1px solid rgba(255, 255, 255, 0.4)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
              py: 2.5,
              px: 1,
              animation: 'float 6s ease-in-out infinite',
            }}
          />

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '3rem', md: '4.5rem', lg: '5rem' },
              fontWeight: 900,
              background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 4px 30px rgba(0, 0, 0, 0.4)',
              animation: 'fadeInUp 1s ease-out',
              lineHeight: 1.1,
              '@keyframes fadeInUp': {
                from: { opacity: 0, transform: 'translateY(40px)' },
                to: { opacity: 1, transform: 'translateY(0)' },
              },
            }}
          >
            Partner With Us
          </Typography>

          <Typography
            variant="h5"
            sx={{
              fontSize: { xs: '1.15rem', md: '1.35rem' },
              color: 'rgba(255, 255, 255, 0.95)',
              maxWidth: 800,
              lineHeight: 1.9,
              fontWeight: 400,
              textShadow: '0 2px 15px rgba(0, 0, 0, 0.3)',
              animation: 'fadeInUp 1s ease-out 0.2s backwards',
            }}
          >
            Join our growing network of partners and help shape the future of
            talent acquisition. Together, we can create better hiring
            experiences for companies and candidates worldwide.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
