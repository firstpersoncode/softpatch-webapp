'use client';

import { Box, Container, Typography, Button, Grid } from '@mui/material';
import { useRouter } from 'next/navigation';
import { THEME_PRIMARY_COLOR } from '@/app/utils/constants';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import GroupsIcon from '@mui/icons-material/Groups';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import Link from 'next/link';

const PRIMARY_COLOR = THEME_PRIMARY_COLOR;
const PRIMARY_DARK = '#5A7A47';
const PRIMARY_LIGHT = '#8AB86F';

const hexToRgba = (hex, alpha) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const features = [
  {
    icon: <RocketLaunchIcon sx={{ fontSize: 40 }} />,
    title: 'Innovation First',
    description: 'Cutting-edge technology meets human touch',
  },
  {
    icon: <GroupsIcon sx={{ fontSize: 40 }} />,
    title: 'Global Network',
    description: 'Connect with talent across 25+ countries',
  },
  {
    icon: <EmojiEventsIcon sx={{ fontSize: 40 }} />,
    title: 'Proven Results',
    description: '10,000+ successful placements and counting',
  },
  {
    icon: <TrendingUpIcon sx={{ fontSize: 40 }} />,
    title: 'Growth Focused',
    description: 'Scale your team with confidence and speed',
  },
];

export default function WhoWeAre() {
  const router = useRouter();

  return (
    <Box
      sx={{
        position: 'relative',
        py: { xs: 12, md: 16 },
        background: '#242424ff',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 30%, ${hexToRgba(
              PRIMARY_COLOR,
              0.2
            )} 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, ${hexToRgba(
              PRIMARY_LIGHT,
              0.15
            )} 0%, transparent 50%)
          `,
          animation: 'breathe 8s ease-in-out infinite',
        },
        '@keyframes breathe': {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 },
        },
      }}
    >
      <Container maxWidth='lg' sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={6} alignItems='center'>
          {/* Left Content */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box>
              {/* Badge */}
              <Box
                sx={{
                  display: 'inline-block',
                  px: 3,
                  py: 1.5,
                  mb: 4,
                  borderRadius: 50,
                  background: `linear-gradient(135deg, ${hexToRgba(
                    PRIMARY_COLOR,
                    0.2
                  )}, ${hexToRgba(PRIMARY_LIGHT, 0.2)})`,
                  border: `2px solid ${hexToRgba(PRIMARY_COLOR, 0.3)}`,
                  backdropFilter: 'blur(20px)',
                  animation: 'float 6s ease-in-out infinite',
                  '@keyframes float': {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-15px)' },
                  },
                }}
              >
                <Typography
                  sx={{
                    color: PRIMARY_LIGHT,
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                  }}
                >
                  ✨ Who We Are
                </Typography>
              </Box>

              {/* Main Heading */}
              <Typography
                variant='h2'
                sx={{
                  fontSize: { xs: '2.5rem', md: '3.5rem', lg: '4rem' },
                  fontWeight: 900,
                  mb: 3,
                  lineHeight: 1.1,
                  background: `linear-gradient(135deg, #ffffff 0%, ${PRIMARY_LIGHT} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: `0 0 80px ${hexToRgba(PRIMARY_COLOR, 0.4)}`,
                  animation: 'fadeInUp 1s ease-out',
                  '@keyframes fadeInUp': {
                    from: { opacity: 0, transform: 'translateY(30px)' },
                    to: { opacity: 1, transform: 'translateY(0)' },
                  },
                }}
              >
                Redefining How
                <br />
                Companies Hire
              </Typography>

              {/* Description */}
              <Typography
                variant='h6'
                sx={{
                  fontSize: { xs: '1.1rem', md: '1.25rem' },
                  color: 'rgba(255, 255, 255, 0.8)',
                  lineHeight: 1.8,
                  mb: 5,
                  animation: 'fadeInUp 1s ease-out 0.2s backwards',
                }}
              >
                We&apos;re on a mission to connect world-class talent with
                game-changing opportunities. Through intelligent matching and
                transparent processes, we&apos;re making recruitment faster,
                smarter, and more human.
              </Typography>

              {/* CTA Button */}
              <Link href='/company'>
                <Button
                  sx={{
                    background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_DARK} 100%)`,
                    color: 'white',
                    px: 5,
                    py: 2.5,
                    borderRadius: 50,
                    fontSize: '1.1rem',
                    fontWeight: 800,
                    textTransform: 'none',
                    boxShadow: `0 20px 50px ${hexToRgba(PRIMARY_COLOR, 0.5)}`,
                    border: `2px solid ${hexToRgba(PRIMARY_COLOR, 0.4)}`,
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    animation: 'fadeInUp 1s ease-out 0.4s backwards',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: '-100%',
                      width: '100%',
                      height: '100%',
                      background:
                        'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                      transition: 'left 0.6s',
                    },
                    '&:hover': {
                      transform: 'translateY(-5px) scale(1.05)',
                      boxShadow: `0 30px 70px ${hexToRgba(PRIMARY_COLOR, 0.7)}`,
                      '&::before': {
                        left: '100%',
                      },
                    },
                  }}
                >
                  Discover Our Story
                </Button>
              </Link>
            </Box>
          </Grid>

          {/* Right Content - Feature Cards */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Grid container spacing={3}>
              {features.map((feature, index) => (
                <Grid size={{ xs: 6 }} key={index}>
                  <Box
                    sx={{
                      p: 4,
                      borderRadius: 4,
                      background: `linear-gradient(135deg, ${hexToRgba(
                        PRIMARY_COLOR,
                        0.08
                      )} 0%, ${hexToRgba(PRIMARY_DARK, 0.05)} 100%)`,
                      backdropFilter: 'blur(20px)',
                      border: `1px solid ${hexToRgba(PRIMARY_COLOR, 0.2)}`,
                      transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                      animation: `slideIn 0.8s ease-out ${
                        index * 0.15
                      }s backwards`,
                      '@keyframes slideIn': {
                        from: { opacity: 0, transform: 'translateY(40px)' },
                        to: { opacity: 1, transform: 'translateY(0)' },
                      },
                      '&:hover': {
                        transform: 'translateY(-15px) scale(1.05)',
                        background: `linear-gradient(135deg, ${hexToRgba(
                          PRIMARY_COLOR,
                          0.15
                        )} 0%, ${hexToRgba(PRIMARY_DARK, 0.1)} 100%)`,
                        borderColor: hexToRgba(PRIMARY_COLOR, 0.5),
                        boxShadow: `0 30px 70px ${hexToRgba(
                          PRIMARY_COLOR,
                          0.4
                        )}`,
                        '& .feature-icon': {
                          transform: 'scale(1.2) rotate(10deg)',
                          color: PRIMARY_LIGHT,
                        },
                      },
                    }}
                  >
                    {/* Icon */}
                    <Box
                      className='feature-icon'
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 70,
                        height: 70,
                        borderRadius: 3,
                        background: `linear-gradient(135deg, ${hexToRgba(
                          PRIMARY_COLOR,
                          0.2
                        )} 0%, ${hexToRgba(PRIMARY_LIGHT, 0.15)} 100%)`,
                        color: PRIMARY_COLOR,
                        mb: 3,
                        transition: 'all 0.4s ease',
                        border: `2px solid ${hexToRgba(PRIMARY_COLOR, 0.3)}`,
                      }}
                    >
                      {feature.icon}
                    </Box>

                    {/* Title */}
                    <Typography
                      variant='h6'
                      sx={{
                        fontWeight: 800,
                        fontSize: '1.15rem',
                        color: 'white',
                        mb: 1.5,
                      }}
                    >
                      {feature.title}
                    </Typography>

                    {/* Description */}
                    <Typography
                      variant='body2'
                      sx={{
                        color: 'rgba(255, 255, 255, 0.7)',
                        lineHeight: 1.6,
                        fontSize: '0.95rem',
                      }}
                    >
                      {feature.description}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>

      {/* Decorative Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '300px',
          height: '300px',
          background: `radial-gradient(circle, ${hexToRgba(
            PRIMARY_COLOR,
            0.2
          )} 0%, transparent 70%)`,
          filter: 'blur(60px)',
          animation: 'pulse 5s ease-in-out infinite',
          '@keyframes pulse': {
            '0%, 100%': { transform: 'scale(1)', opacity: 0.5 },
            '50%': { transform: 'scale(1.3)', opacity: 0.8 },
          },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '15%',
          right: '8%',
          width: '400px',
          height: '400px',
          background: `radial-gradient(circle, ${hexToRgba(
            PRIMARY_LIGHT,
            0.15
          )} 0%, transparent 70%)`,
          filter: 'blur(80px)',
          animation: 'pulse 6s ease-in-out infinite 1.5s',
        }}
      />
    </Box>
  );
}
