import { Box, Container, Typography, Grid, Stack } from '@mui/material';
import {
  Rocket as RocketIcon,
  Groups as GroupsIcon,
  Psychology as PsychologyIcon,
  LocalHospital as HealthIcon,
  AttachMoney as MoneyIcon,
  Home as HomeIcon,
} from '@mui/icons-material';

const benefits = [
  {
    icon: <MoneyIcon />,
    title: 'Competitive Salary',
    description:
      'Industry-leading compensation packages with equity options and performance bonuses.',
  },
  {
    icon: <HomeIcon />,
    title: 'Remote First',
    description:
      'Work from anywhere in the world. We believe in flexibility and work-life balance.',
  },
  {
    icon: <HealthIcon />,
    title: 'Health & Wellness',
    description:
      'Comprehensive health insurance, mental health support, and wellness programs.',
  },
  {
    icon: <PsychologyIcon />,
    title: 'Learning & Growth',
    description:
      'Annual learning budget, conference attendance, and mentorship programs.',
  },
  {
    icon: <RocketIcon />,
    title: 'Career Growth',
    description:
      'Clear career progression paths and opportunities to take on leadership roles.',
  },
  {
    icon: <GroupsIcon />,
    title: 'Diverse Team',
    description:
      'Work with talented people from 20+ countries in an inclusive environment.',
  },
];

export default function WhyJoinUs() {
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
              Why Join Us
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
              We&apos;re building something special and want you to be part of it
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
