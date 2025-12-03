import { Box, Container, Typography, Grid, Stack } from '@mui/material';
import {
  Handshake as HandshakeIcon,
  TrendingUp as GrowthIcon,
  Support as SupportIcon,
  EmojiEvents as RewardsIcon,
  Group as CommunityIcon,
  Campaign as MarketingIcon,
} from '@mui/icons-material';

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
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#f8fafc' }}>
      <Container maxWidth="lg">
        <Stack spacing={6}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: '2rem', md: '2.5rem' },
                fontWeight: 700,
                mb: 2,
              }}
            >
              Partner Benefits
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: '1.125rem',
                color: 'text.secondary',
                maxWidth: 700,
                mx: 'auto',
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
                  spacing={2}
                  sx={{
                    p: 3,
                    height: '100%',
                    bgcolor: 'white',
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'all 0.3s',
                    '&:hover': {
                      boxShadow: 4,
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'primary.light',
                      borderRadius: 2,
                      color: 'white',
                    }}
                  >
                    {benefit.icon}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {benefit.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary', lineHeight: 1.7 }}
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
