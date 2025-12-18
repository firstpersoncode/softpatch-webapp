'use client';

import { Box, Container, Typography, Chip, Rating } from '@mui/material';
import { StarRate, Security, VerifiedUser } from '@mui/icons-material';
import { useState, useEffect, useRef } from 'react';

export default function RatingSection() {
  const [animatedRating, setAnimatedRating] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const intervalRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            
            intervalRef.current = setInterval(() => {
              setAnimatedRating(v => {
                if (v >= 5) {
                  clearInterval(intervalRef.current);
                  return 5;
                }

                return v += 1;
              });
            }, 80);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasAnimated]);

  return (
    <Box ref={sectionRef} sx={{ py: 8, bgcolor: 'white' }}>
      <Container maxWidth='lg'>
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            variant='h3'
            sx={{
              fontWeight: 700,
              color: '#2d3748',
              mb: 2,
            }}
          >
            Trusted by Top Talent
          </Typography>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              mb: 3,
            }}
          >
            <Rating
              value={animatedRating}
              readOnly
              size='large'
              sx={{
                fontSize: '3rem',
                '& .MuiRating-icon': {
                  mx: 0.5,
                },
                '@keyframes starPulse': {
                  '0%, 100%': {
                    transform: 'scale(1)',
                  },
                  '50%': {
                    transform: 'scale(1.25)',
                  },
                },
                '& .MuiRating-iconFilled': {
                  color: '#ffd700',
                  animation: 'starPulse 2s ease-in-out infinite',
                },
              }}
            />
          </Box>

          <Typography
            variant='h6'
            sx={{
              color: '#4a5568',
              maxWidth: 600,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Our platform features only{' '}
            <Box
              component='span'
              sx={{ fontWeight: 700, color: 'primary.main' }}
            >
              verified, high-rated professionals
            </Box>{' '}
            with proven track records. Every talent goes through rigorous skill
            verification and maintains ongoing performance metrics.
          </Typography>

          <Box
            spacing={4}
            sx={{
              mt: 4,
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'center',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Chip
              icon={<VerifiedUser />}
              label='100% Verified Skills'
              sx={{
                bgcolor: '#e8f5e8',
                color: '#2e7d32',
                fontWeight: 600,
                py: 2,
                px: 1,
              }}
            />
            <Chip
              icon={<StarRate />}
              label='4.9+ Average Rating'
              sx={{
                bgcolor: '#fff3e0',
                color: '#f57c00',
                fontWeight: 600,
                py: 2,
                px: 1,
              }}
            />
            <Chip
              icon={<Security />}
              label='Fraud-Proof Assessments'
              sx={{
                bgcolor: '#e3f2fd',
                color: '#1976d2',
                fontWeight: 600,
                py: 2,
                px: 1,
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
