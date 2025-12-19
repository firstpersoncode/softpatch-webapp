import { Box, Container, Typography, Grid, Stack, Chip } from '@mui/material';
import {
  Handshake as HandshakeIcon,
  TrendingUp as GrowthIcon,
  Support as SupportIcon,
  EmojiEvents as RewardsIcon,
  Group as CommunityIcon,
  Campaign as MarketingIcon,
} from '@mui/icons-material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

const benefits = [
  {
    icon: <GrowthIcon />,
    title: 'Revenue Growth',
    description:
      'Generate new revenue streams through our partner program with competitive commission structures.',
  },
  {
    icon: <SupportIcon />,
    title: 'Dedicated Support',
    description:
      'Access a dedicated partner success team to help you maximize your partnership value.',
  },
  {
    icon: <MarketingIcon />,
    title: 'Co-Marketing',
    description:
      'Benefit from joint marketing initiatives, case studies, and co-branded materials.',
  },
  {
    icon: <RewardsIcon />,
    title: 'Partner Rewards',
    description:
      'Earn rewards, incentives, and recognition as you grow with our platform.',
  },
  {
    icon: <CommunityIcon />,
    title: 'Partner Network',
    description:
      'Join a community of like-minded partners and share best practices.',
  },
  {
    icon: <HandshakeIcon />,
    title: 'Strategic Collaboration',
    description:
      'Work closely with our team to build integrations and custom solutions.',
  },
];

export default function PartnerBenefits() {
  return (
    <Box 
      sx={{ 
        py: { xs: 10, md: 14 }, 
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 25% 35%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
          animation: 'breathe 6s ease-in-out infinite',
        },
        '@keyframes breathe': {
          '0%, 100%': { opacity: 0.7 },
          '50%': { opacity: 1 },
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Stack spacing={7}>
          <Box sx={{ textAlign: 'center' }}>
            <Chip
              icon={<AutoAwesomeIcon sx={{ fontSize: '1rem !important' }} />}
              label="EXCLUSIVE BENEFITS"
              sx={{
                mb: 4,
                bgcolor: 'rgba(255, 255, 255, 0.25)',
                backdropFilter: 'blur(10px)',
                color: 'white',
                fontWeight: 800,
                fontSize: '0.8rem',
                letterSpacing: '2px',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                py: 2.5,
                px: 1,
              }}
            />

            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                fontWeight: 900,
                mb: 3,
                background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: '0 4px 25px rgba(0, 0, 0, 0.3)',
              }}
            >
              Partner Benefits
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontSize: { xs: '1.1rem', md: '1.25rem' },
                color: 'rgba(255, 255, 255, 0.95)',
                maxWidth: 750,
                mx: 'auto',
                lineHeight: 1.8,
                fontWeight: 400,
                textShadow: '0 2px 12px rgba(0, 0, 0, 0.2)',
              }}
            >
              Unlock exclusive benefits and grow your business with our partner
              program
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {benefits.map((benefit, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                <Stack
                  spacing={2.5}
                  sx={{
                    p: 4,
                    height: '100%',
                    minHeight: 220,
                    background: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderRadius: 4,
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    animation: `fadeInScale 0.7s ease-out ${index * 0.15}s backwards`,
                    '@keyframes fadeInScale': {
                      from: { opacity: 0, transform: 'scale(0.85)' },
                      to: { opacity: 1, transform: 'scale(1)' },
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: '-50%',
                      left: '-50%',
                      width: '200%',
                      height: '200%',
                      background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.15), transparent)',
                      transform: 'rotate(45deg)',
                      transition: 'all 0.6s',
                    },
                    '&:hover': {
                      transform: 'translateY(-15px) scale(1.05)',
                      boxShadow: '0 25px 70px rgba(0, 0, 0, 0.4)',
                      background: 'rgba(255, 255, 255, 0.25)',
                      borderColor: 'rgba(255, 255, 255, 0.6)',
                      '&::before': {
                        left: '100%',
                      },
                      '& .benefit-icon': {
                        transform: 'scale(1.2) rotate(10deg)',
                        boxShadow: '0 15px 40px rgba(255, 255, 255, 0.4)',
                      },
                    },
                  }}
                >
                  <Box
                    className="benefit-icon"
                    sx={{
                      width: 70,
                      height: 70,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.15) 100%)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: 3,
                      border: '2px solid rgba(255, 255, 255, 0.4)',
                      color: 'white',
                      fontSize: '2rem',
                      boxShadow: '0 8px 24px rgba(255, 255, 255, 0.2)',
                      transition: 'all 0.4s ease',
                    }}
                  >
                    {benefit.icon}
                  </Box>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      fontWeight: 800,
                      fontSize: '1.25rem',
                      color: 'white',
                      textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                    }}
                  >
                    {benefit.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ 
                      color: 'rgba(255, 255, 255, 0.9)', 
                      lineHeight: 1.8,
                      fontSize: '1rem',
                      textShadow: '0 1px 4px rgba(0, 0, 0, 0.2)',
                    }}
                  >
                    {benefit.description}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
}
