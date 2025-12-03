import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Stack,
  Button,
} from '@mui/material';
import {
  Extension as IntegrationIcon,
  Business as ResellerIcon,
  School as ConsultingIcon,
} from '@mui/icons-material';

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
  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'white' }}>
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
              Partnership Opportunities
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
              Choose the partnership model that best fits your business
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {partnerTypes.map((type, index) => (
              <Grid size={{ xs: 12, md: 4 }} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    boxShadow: 'none',
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'all 0.3s',
                    '&:hover': {
                      boxShadow: 4,
                      transform: 'translateY(-4px)',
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
                        sx={{
                          width: 64,
                          height: 64,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          bgcolor: 'primary.light',
                          borderRadius: 2,
                          color: 'white',
                          '& svg': { fontSize: 32 },
                        }}
                      >
                        {type.icon}
                      </Box>
                      <Box>
                        <Typography
                          variant="h5"
                          sx={{ fontWeight: 600, mb: 1.5 }}
                        >
                          {type.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: 'text.secondary', lineHeight: 1.7 }}
                        >
                          {type.description}
                        </Typography>
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="subtitle2"
                          sx={{ fontWeight: 600, mb: 1.5 }}
                        >
                          What you get:
                        </Typography>
                        <Stack spacing={1}>
                          {type.benefits.map((benefit, idx) => (
                            <Typography
                              key={idx}
                              variant="body2"
                              sx={{
                                color: 'text.secondary',
                                display: 'flex',
                                alignItems: 'center',
                                '&::before': {
                                  content: '"✓"',
                                  color: 'primary.main',
                                  fontWeight: 700,
                                  mr: 1,
                                },
                              }}
                            >
                              {benefit}
                            </Typography>
                          ))}
                        </Stack>
                      </Box>
                      <Button
                        variant="outlined"
                        fullWidth
                        sx={{ textTransform: 'none', mt: 'auto' }}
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
