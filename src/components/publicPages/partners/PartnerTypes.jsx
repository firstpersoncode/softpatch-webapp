'use client';

import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Stack,
  Button,
  Chip,
} from '@mui/material';
import {
  Extension as IntegrationIcon,
  Business as ResellerIcon,
  School as ConsultingIcon,
} from '@mui/icons-material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const partnerTypes = [
  {
    icon: <IntegrationIcon />,
    title: 'Technology Partners',
    description:
      'Integrate your solution with our platform to create seamless experiences for mutual customers.',
    benefits: [
      'API access and documentation',
      'Technical support',
      'Joint go-to-market opportunities',
      'Featured in our marketplace',
    ],
    cta: 'Explore Integration',
  },
  {
    icon: <ResellerIcon />,
    title: 'Reseller Partners',
    description:
      'Resell our platform to your customers and earn competitive commissions while expanding your portfolio.',
    benefits: [
      'Attractive commission structure',
      'Sales training and enablement',
      'Marketing support',
      'Deal registration protection',
    ],
    cta: 'Become a Reseller',
  },
  {
    icon: <ConsultingIcon />,
    title: 'Consulting Partners',
    description:
      'Help clients implement and optimize our platform while growing your consulting practice.',
    benefits: [
      'Certification programs',
      'Implementation resources',
      'Lead sharing opportunities',
      'Partner portal access',
    ],
    cta: 'Join as Consultant',
  },
];

export default function PartnerTypes() {
  const handleScrollToForm = () => {
    const formElement = document.getElementById('partner-application-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  }
  return (
    <Box 
      sx={{ 
        py: { xs: 10, md: 14 },
        bgcolor: '#f8fafc',
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={7}>
          <Box sx={{ textAlign: 'center' }}>
            <Chip
              icon={<TrendingUpIcon sx={{ fontSize: '1rem !important' }} />}
              label="CHOOSE YOUR PATH"
              sx={{
                mb: 4,
                bgcolor: 'rgba(102, 126, 234, 0.15)',
                backdropFilter: 'blur(10px)',
                color: '#667eea',
                fontWeight: 800,
                fontSize: '0.8rem',
                letterSpacing: '2px',
                border: '2px solid rgba(102, 126, 234, 0.3)',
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
                color: 'text.primary',
              }}
            >
              Partnership Types
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontSize: { xs: '1.1rem', md: '1.25rem' },
                color: 'text.secondary',
                maxWidth: 750,
                mx: 'auto',
                lineHeight: 1.8,
              }}
            >
              Choose the partnership model that best fits your business goals
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {partnerTypes.map((type, index) => (
              <Grid size={{ xs: 12, md: 4 }} key={index}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'white',
                    borderRadius: 4,
                    border: '2px solid',
                    borderColor: 'rgba(102, 126, 234, 0.2)',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    animation: `slideUp 0.7s ease-out ${index * 0.15}s backwards`,
                    '@keyframes slideUp': {
                      from: { opacity: 0, transform: 'translateY(50px)' },
                      to: { opacity: 1, transform: 'translateY(0)' },
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '6px',
                      background: 'linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
                      transform: 'scaleX(0)',
                      transformOrigin: 'left',
                      transition: 'transform 0.5s ease',
                    },
                    '&:hover': {
                      boxShadow: '0 25px 60px rgba(102, 126, 234, 0.3)',
                      transform: 'translateY(-12px) scale(1.02)',
                      borderColor: 'rgba(102, 126, 234, 0.5)',
                      '&::before': {
                        transform: 'scaleX(1)',
                      },
                      '& .partner-icon': {
                        transform: 'scale(1.15) rotate(5deg)',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      },
                      '& .cta-button': {
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        transform: 'scale(1.05)',
                      },
                    },
                  }}
                >
                  <CardContent
                    sx={{
                      p: 4,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <Stack spacing={3} sx={{ flex: 1 }}>
                      <Box
                        className="partner-icon"
                        sx={{
                          width: 80,
                          height: 80,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%)',
                          borderRadius: 3,
                          border: '2px solid rgba(102, 126, 234, 0.3)',
                          color: '#667eea',
                          '& svg': { fontSize: 40 },
                          transition: 'all 0.4s ease',
                        }}
                      >
                        {type.icon}
                      </Box>
                      <Box>
                        <Typography
                          variant="h5"
                          sx={{ 
                            fontWeight: 800, 
                            mb: 2,
                            fontSize: '1.5rem',
                            color: '#1a1a1a',
                          }}
                        >
                          {type.title}
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{ 
                            color: 'text.secondary', 
                            lineHeight: 1.8,
                            fontSize: '1rem',
                          }}
                        >
                          {type.description}
                        </Typography>
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="subtitle2"
                          sx={{ 
                            fontWeight: 700, 
                            mb: 2,
                            fontSize: '0.95rem',
                            color: '#667eea',
                          }}
                        >
                          What you get:
                        </Typography>
                        <Stack spacing={1.5}>
                          {type.benefits.map((benefit, idx) => (
                            <Typography
                              key={idx}
                              variant="body2"
                              sx={{
                                color: 'text.secondary',
                                display: 'flex',
                                alignItems: 'flex-start',
                                fontSize: '0.95rem',
                                lineHeight: 1.6,
                                '&::before': {
                                  content: '"✓"',
                                  color: '#667eea',
                                  fontWeight: 900,
                                  fontSize: '1.1rem',
                                  mr: 1.5,
                                  mt: 0.2,
                                },
                              }}
                            >
                              {benefit}
                            </Typography>
                          ))}
                        </Stack>
                      </Box>
                      <Button
                        className="cta-button"
                        variant="outlined"
                        fullWidth
                        onClick={handleScrollToForm}
                        sx={{ 
                          textTransform: 'none',
                          mt: 'auto',
                          py: 1.5,
                          fontWeight: 700,
                          fontSize: '1.05rem',
                          borderWidth: '2px',
                          borderColor: 'rgba(102, 126, 234, 0.4)',
                          color: '#667eea',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            borderWidth: '2px',
                            borderColor: 'transparent',
                          },
                        }}
                      >
                        {type.cta}
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
}
