import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  Chip,
  Stack,
  Avatar,
} from '@mui/material';
import Link from 'next/link';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const partners = [
  {
    name: 'TechCorp',
    logo: 'TC',
    type: 'Technology Partner',
    description: 'ATS integration for seamless candidate management',
  },
  {
    name: 'CloudHR',
    logo: 'CH',
    type: 'Technology Partner',
    description: 'HRIS system integration for unified employee data',
  },
  {
    name: 'Talent Solutions',
    logo: 'TS',
    type: 'Reseller Partner',
    description: 'HR consulting and platform implementation',
  },
  {
    name: 'Global Staffing',
    logo: 'GS',
    type: 'Reseller Partner',
    description: 'Recruitment services across 30+ countries',
  },
  {
    name: 'HR Advisors',
    logo: 'HA',
    type: 'Consulting Partner',
    description: 'Strategic HR transformation consulting',
  },
  {
    name: 'Workforce Analytics',
    logo: 'WA',
    type: 'Technology Partner',
    description: 'People analytics and reporting tools',
  },
];

export default function PartnersSection() {

  return (
    <Box
      sx={{
        py: 12,
        position: 'relative',
        overflow: 'hidden',
        background:
          'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
          animation: 'pulse 8s ease-in-out infinite',
        },
        '@keyframes pulse': {
          '0%, 100%': {
            opacity: 1,
          },
          '50%': {
            opacity: 0.6,
          },
        },
      }}
    >
      {/* Floating Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '100px',
          height: '100px',
          background:
            'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite',
          '@keyframes float': {
            '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
            '50%': { transform: 'translateY(-20px) translateX(20px)' },
          },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '15%',
          right: '10%',
          width: '150px',
          height: '150px',
          background:
            'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'float 8s ease-in-out infinite',
          animationDelay: '1s',
        }}
      />

      <Container maxWidth='lg' sx={{ position: 'relative', zIndex: 1 }}>
        {/* Header Section with Enhanced Styling */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Chip
            icon={<AutoAwesomeIcon sx={{ fontSize: '1rem !important' }} />}
            label='TRUSTED WORLDWIDE'
            sx={{
              mb: 3,
              bgcolor: 'rgba(255, 255, 255, 0.25)',
              backdropFilter: 'blur(10px)',
              color: 'white',
              fontWeight: 700,
              fontSize: '0.75rem',
              letterSpacing: '1.5px',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
            }}
          />

          <Typography
            variant='h2'
            sx={{
              fontWeight: 800,
              background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              mb: 3,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
              animation: 'fadeInUp 1s ease-out',
              '@keyframes fadeInUp': {
                from: {
                  opacity: 0,
                  transform: 'translateY(30px)',
                },
                to: {
                  opacity: 1,
                  transform: 'translateY(0)',
                },
              },
            }}
          >
            Trusted Partners & Collaborators
          </Typography>

          <Typography
            variant='h6'
            sx={{
              color: 'rgba(255, 255, 255, 0.95)',
              maxWidth: 700,
              mx: 'auto',
              lineHeight: 1.8,
              fontSize: { xs: '1rem', md: '1.25rem' },
              fontWeight: 400,
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
            }}
          >
            Leading companies worldwide trust our platform to help shape the
            future of talent acquisition and innovation.
          </Typography>
        </Box>

        {/* Partner Logos Grid with Glassmorphism */}
        <Grid container spacing={4}>
          {partners.map((partner, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <Box
                sx={{
                  p: 4,
                  height: '100%',
                  minHeight: 200,
                  background: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  borderRadius: 4,
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  position: 'relative',
                  overflow: 'hidden',
                  transition:
                    'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  animation: `fadeIn 0.7s ease-out ${index * 0.12}s backwards`,
                  '@keyframes fadeIn': {
                    from: { opacity: 0, transform: 'scale(0.9)' },
                    to: { opacity: 1, transform: 'scale(1)' },
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: '-50%',
                    left: '-50%',
                    width: '200%',
                    height: '200%',
                    background:
                      'linear-gradient(45deg, transparent, rgba(255,255,255,0.12), transparent)',
                    transform: 'rotate(45deg)',
                    transition: 'all 0.6s',
                  },
                  '&:hover': {
                    transform: 'translateY(-12px) scale(1.03)',
                    boxShadow: '0 25px 60px rgba(0, 0, 0, 0.4)',
                    background: 'rgba(255, 255, 255, 0.25)',
                    borderColor: 'rgba(255, 255, 255, 0.5)',
                    '&::before': {
                      left: '100%',
                    },
                    '& .partner-avatar': {
                      transform: 'scale(1.15)',
                      boxShadow: '0 15px 40px rgba(255, 255, 255, 0.3)',
                    },
                  },
                }}
              >
                <Stack spacing={2.5} alignItems='center' textAlign='center'>
                  <Avatar
                    className='partner-avatar'
                    sx={{
                      width: 90,
                      height: 90,
                      background:
                        'linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.15) 100%)',
                      backdropFilter: 'blur(10px)',
                      border: '3px solid rgba(255, 255, 255, 0.4)',
                      color: 'white',
                      fontSize: '2rem',
                      fontWeight: 900,
                      boxShadow: '0 10px 30px rgba(255, 255, 255, 0.2)',
                      transition: 'all 0.4s ease',
                    }}
                  >
                    {partner.logo}
                  </Avatar>
                  <Box>
                    <Typography
                      variant='h6'
                      sx={{
                        fontWeight: 800,
                        mb: 1,
                        fontSize: '1.3rem',
                        color: 'white',
                        textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                      }}
                    >
                      {partner.name}
                    </Typography>
                    <Chip
                      label={partner.type}
                      size='small'
                      sx={{
                        bgcolor: 'rgba(255, 255, 255, 0.3)',
                        backdropFilter: 'blur(10px)',
                        color: 'white',
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        height: '24px',
                        border: '1px solid rgba(255, 255, 255, 0.4)',
                        mb: 2,
                      }}
                    />
                  </Box>
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Call to Action Section */}
        <Box
          sx={{
            textAlign: 'center',
            mt: 8,
            p: 5,
            borderRadius: 5,
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              mb: 2,
            }}
          >
            <TrendingUpIcon sx={{ color: 'white', fontSize: '2rem' }} />
            <Typography
              variant='h5'
              sx={{
                color: 'white',
                fontWeight: 700,
                textShadow: '0 2px 10px rgba(0,0,0,0.2)',
              }}
            >
              Join 500+ companies already using our platform
            </Typography>
          </Box>

          <Link href='/company/partners' style={{ textDecoration: 'none' }}>
            <Button
              variant='contained'
              size='large'
              sx={{
                background: 'linear-gradient(135deg, #4ecdc4 0%, #44a3a0 100%)',
                color: 'white',
                py: 2,
                px: 5,
                borderRadius: 3,
                fontWeight: 700,
                fontSize: '1.1rem',
                boxShadow: '0 8px 24px rgba(78, 205, 196, 0.4)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                textTransform: 'none',
                animation: 'glow 2s ease-in-out infinite',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '-50%',
                  left: '-50%',
                  width: '200%',
                  height: '200%',
                  background:
                    'linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent)',
                  transform: 'rotate(45deg)',
                  animation: 'shine 2s ease-in-out infinite',
                },
                '&:hover': {
                  transform: 'translateY(-4px) scale(1.05)',
                  boxShadow: '0 12px 32px rgba(78, 205, 196, 0.6)',
                  background:
                    'linear-gradient(135deg, #5eddd4 0%, #54b3b0 100%)',
                },
                '&:active': {
                  transform: 'translateY(-2px) scale(1.02)',
                },
                '@keyframes glow': {
                  '0%, 100%': {
                    boxShadow: '0 8px 24px rgba(78, 205, 196, 0.4)',
                  },
                  '50%': {
                    boxShadow:
                      '0 12px 32px rgba(78, 205, 196, 0.7), 0 0 20px rgba(78, 205, 196, 0.5)',
                  },
                },
                '@keyframes shine': {
                  '0%': {
                    left: '-150%',
                  },
                  '100%': {
                    left: '150%',
                  },
                },
              }}
            >
              ✨ Become a Partner
            </Button>
          </Link>

          <Typography
            variant='body2'
            sx={{
              mt: 3,
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '0.9rem',
              fontStyle: 'italic',
            }}
          >
            🎯 Exclusive benefits • 🚀 Priority support • 💎 Premium features
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
