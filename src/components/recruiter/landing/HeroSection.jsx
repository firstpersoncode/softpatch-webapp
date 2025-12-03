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
import { WorkOutline, BusinessOutlined, Close, DoneAll } from '@mui/icons-material';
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
        background: `linear-gradient(120deg, #26a69a 0%, #cdeaffff 100%)`,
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
          Empower Your Recruitment with{' '}
          <Box component='span' sx={{ color: '#ffd700' }}>
            Intelligent Hiring Solutions
          </Box>{' '}
          Platform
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
          Streamline your hiring process with Automation tools for sourcing,
          screening, and matching top talent.
        </Typography>

        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Link href='/recruiter/home'>
            <Button
              variant='contained'
              size='large'
              startIcon={<DoneAll />}
              sx={{
                bgcolor: '#1b958dff',
                color: 'white',
                py: 2,
                px: 4,
                borderRadius: 3,
                fontSize: '1.1rem',
                fontWeight: 600,
                boxShadow: '0 8px 25px rgba(78, 205, 196, 0.4)',
                '&:hover': {
                  bgcolor: '#26a69a',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 35px rgba(78, 205, 196, 0.6)',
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
