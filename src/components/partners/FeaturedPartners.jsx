import { Box, Container, Typography, Grid, Stack, Avatar } from '@mui/material';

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

export default function FeaturedPartners() {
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
              Featured Partners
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
              Meet some of our trusted partners helping customers succeed
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {partners.map((partner, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                <Box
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
                  <Stack spacing={2} alignItems="center" textAlign="center">
                    <Avatar
                      sx={{
                        width: 80,
                        height: 80,
                        bgcolor: 'primary.main',
                        fontSize: '1.75rem',
                        fontWeight: 700,
                      }}
                    >
                      {partner.logo}
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {partner.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: 'primary.main',
                          fontWeight: 500,
                          display: 'block',
                          mb: 1,
                        }}
                      >
                        {partner.type}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: 'text.secondary', lineHeight: 1.6 }}
                      >
                        {partner.description}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
}
