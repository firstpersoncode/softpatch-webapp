'use client';

import { Box, Container, Typography, Grid, Card, Avatar } from '@mui/material';
import { Groups, Business, Assessment } from '@mui/icons-material';
import { useState, useEffect } from 'react';

export default function StatsSection() {
  const [counters, setCounters] = useState({
    hired: 0,
    assessments: 0,
    candidates: 0,
  });

  useEffect(() => {
    const targets = {
      hired: 12500,
      assessments: 85000,
      candidates: 45000,
    };

    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepTime = duration / steps;

    const timers = Object.keys(targets).map((key) => {
      const increment = targets[key] / steps;
      let current = 0;

      return setInterval(() => {
        current += increment;
        if (current >= targets[key]) {
          current = targets[key];
          clearInterval(
            timers.find(
              (timer) => timer === timers[Object.keys(targets).indexOf(key)]
            )
          );
        }
        setCounters((prev) => ({ ...prev, [key]: Math.floor(current) }));
      }, stepTime);
    });

    return () => timers.forEach((timer) => clearInterval(timer));
  }, []);

  const stats = [
    {
      icon: <Groups />,
      number: counters.hired.toLocaleString(),
      label: 'Hired Candidates',
      color: 'secondary.main',
      bgColor: '#ffebee',
    },
    {
      icon: <Assessment />,
      number: counters.assessments.toLocaleString(),
      label: 'Assessments Taken',
      color: 'primary.main',
      bgColor: '#e0f7fa',
    },
    {
      icon: <Business />,
      number: counters.candidates.toLocaleString(),
      label: 'Active Candidates',
      color: 'primary.main',
      bgColor: '#e8eaf6',
    },
  ];

  return (
    <Box sx={{ py: 8, bgcolor: 'white' }}>
      <Container maxWidth='lg'>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant='h3'
            sx={{
              fontWeight: 700,
              color: '#2d3748',
              mb: 3,
            }}
          >
            Trusted by Thousands
          </Typography>

          <Typography
            variant='h6'
            sx={{
              color: '#4a5568',
              maxWidth: 600,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Join the growing community of professionals and companies using our
            platform to accelerate their success.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {stats.map((stat, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <Card
                sx={{
                  p: 4,
                  textAlign: 'center',
                  border: 'none',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                  borderRadius: 4,
                  height: '100%',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                  },
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    mb: 3,
                  }}
                >
                  <Avatar
                    sx={{
                      bgcolor: stat.bgColor,
                      color: stat.color,
                      width: 80,
                      height: 80,
                      fontSize: '2rem',
                    }}
                  >
                    {stat.icon}
                  </Avatar>
                </Box>

                <Typography
                  variant='h2'
                  sx={{
                    fontWeight: 800,
                    color: stat.color,
                    mb: 1,
                    fontSize: { xs: '2.5rem', md: '3rem' },
                  }}
                >
                  {stat.number}+
                </Typography>

                <Typography
                  variant='h6'
                  sx={{
                    color: '#4a5568',
                    fontWeight: 600,
                  }}
                >
                  {stat.label}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
