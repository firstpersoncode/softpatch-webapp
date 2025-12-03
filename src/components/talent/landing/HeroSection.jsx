'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  useTheme,
  useMediaQuery,
  Stack,
} from '@mui/material';
import {
  WorkOutline,
  BusinessOutlined,
  Close,
  DoneAll,
} from '@mui/icons-material';
import { useEffect, useState } from 'react';
import Logo from '@/components/Logo';
import Link from 'next/link';
import { useGlobalProvider } from '@/providers/GlobalProvider';

export default function HeroSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const {
    session: { createCheckSession },
  } = useGlobalProvider();

  useEffect(() => {
    const checkSession = createCheckSession({
      isPublic: true,
      closable: true,
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  return (
    <Box
      sx={{
        background: `linear-gradient(120deg, #ff5252 0%, #ffd7d7ff 100%)`,
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated Background Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.1,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '20%',
            left: '10%',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'white',
            animation: 'float 6s ease-in-out infinite',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: '20%',
            right: '10%',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            background: 'white',
            animation: 'float 8s ease-in-out infinite reverse',
          },
        }}
      />

      <Container maxWidth='lg' sx={{ position: 'relative', zIndex: 1 }}>
        {/* Navigation */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            py: 2,
            mb: 6,
          }}
        >
          <Link href='/'>
            <Logo textColor='white' />
          </Link>
        </Box>

        {/* <Typography
          variant='h1'
          sx={{
            fontWeight: 800,
            color: 'white',
            mb: 3,
            lineHeight: 1.2,
            textAlign: 'center',
            fontSize: { xs: '2.5rem', sm: '4rem' },
          }}
        >
          One Platform for{' '}
          <Box component='span' sx={{ color: '#ffd700' }}>
            Sourcing, Screening & Matching
          </Box>{' '}
          Top Talent
        </Typography> */}

        <Typography
          variant='h1'
          sx={{
            fontWeight: 800,
            color: 'white',
            mb: 3,
            lineHeight: 1.2,
            textAlign: 'center',
            fontSize: { xs: '2.5rem', sm: '4rem' },
          }}
        >
          Your Gateway to{' '}
          <Box component='span' sx={{ color: '#ffd700' }}>
            Top Opportunities
          </Box>{' '}
          Worldwide
        </Typography>

        <Typography
          variant='h2'
          sx={{
            color: 'rgba(255,255,255,0.9)',
            mb: 4,
            fontWeight: 400,
            lineHeight: 1.6,
            fontSize: { xs: '1rem', sm: '1.5rem' },
            textAlign: 'center',
          }}
        >
          Join us to explore curated job opportunities, showcase your verified
          skills, and connect with top employers globally.
        </Typography>

        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Link href='/openings'>
            <Button
              variant='contained'
              size='large'
              startIcon={<DoneAll />}
              sx={{
                bgcolor: '#962020ff',
                color: 'white',
                py: 2,
                px: 4,
                borderRadius: 3,
                fontSize: '1.1rem',
                fontWeight: 600,
                boxShadow: '0 8px 25px rgba(205, 78, 78, 0.4)',
                '&:hover': {
                  bgcolor: '#d54e4eff',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 35px rgba(205, 78, 78, 0.6)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Get Started
            </Button>
          </Link>
        </Box>
      </Container>

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </Box>
  );
}
