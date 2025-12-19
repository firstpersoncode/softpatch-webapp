'use client';

import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  Avatar,
  Slide,
  Zoom,
} from '@mui/material';
import { Groups, Business, Assessment } from '@mui/icons-material';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

export default function StatsSection() {
  const [counters, setCounters] = useState({
    hired: 0,
    assessments: 0,
    candidates: 0,
  });
  const [hasAnimated, setHasAnimated] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            setIsVisible(true);

            const targets = {
              hired: 12500,
              assessments: 85000,
              candidates: 45000,
            };

            const duration = 2000; // 2 seconds
            const steps = 50;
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
                      (timer) =>
                        timer === timers[Object.keys(targets).indexOf(key)]
                    )
                  );
                }
                setCounters((prev) => ({
                  ...prev,
                  [key]: Math.floor(current),
                }));
              }, stepTime);
            });

            return () => timers.forEach((timer) => clearInterval(timer));
          }
        });
      },
      { threshold: 0.25 }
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

  const stats = [
    {
      icon: <Groups />,
      number: counters.hired.toLocaleString(),
      label: 'Hired Candidates',
      color: 'secondary.light',
      bgColor: '#ffebee',
    },
    {
      icon: <Assessment />,
      number: counters.assessments.toLocaleString(),
      label: 'Assessments Taken',
      color: 'primary.light',
      bgColor: '#e0f7fa',
    },
    {
      icon: <Business />,
      number: counters.candidates.toLocaleString(),
      label: 'Active Candidates',
      color: 'primary.light',
      bgColor: '#e8eaf6',
    },
  ];

  return (
    <Box
      ref={sectionRef}
      sx={{
        py: 8,
        bgcolor: 'white',
        position: 'relative',
        minHeight: { xs: '100vh', sm: '80vh' },
        bgcolor: '#333',
      }}
    >
      <Image
        src='/images/home-2.gif'
        alt='trusted'
        layout='fill'
        objectFit='cover'
      />

      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1,
          backgroundColor: 'rgba(0,0,0,0.35)',
          backdropFilter: 'blur(2px)',
        }}
      />

      <Container
        maxWidth='lg'
        sx={{
          position: 'relative',
          zIndex: 2,
          minHeight: { xs: '100vh', sm: '80vh' },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 6,
        }}
      >
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            variant='h3'
            sx={{
              fontWeight: 700,
              color: 'white',
              mb: 3,
            }}
          >
            Trusted by Thousands
          </Typography>

          <Typography
            variant='h6'
            sx={{
              color: 'white',
              maxWidth: 600,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Join the growing community of professionals and companies using our
            platform to accelerate their success.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 2, sm: 4 }}>
          {stats.map((stat, index) => (
            <Grid size={{ xs: 4 }} key={index}>
              <Zoom
                direction='up'
                in={isVisible}
                timeout={{
                  enter: 1000 + index * 200,
                }}
                style={{ transitionDelay: isVisible ? '500ms' : '0ms' }}
                // mountOnEnter
                // unmountOnExit={false}
              >
                <Card
                  sx={{
                    p: { xs: 2, sm: 4 },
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
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(25px)',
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
                      fontSize: { xs: '1.25rem', md: '3rem' },
                    }}
                  >
                    {stat.number}+
                  </Typography>

                  <Typography
                    variant='h6'
                    sx={{
                      color: '#ffffffc7',
                      fontWeight: 600,
                      fontSize: { xs: '0.75rem', md: '1.2rem' },
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Card>
              </Zoom>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
