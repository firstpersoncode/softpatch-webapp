import { Box, Container, Typography, Button, Grid, Card } from '@mui/material';
import Link from 'next/link';

export default function PartnersSection() {
  const partners = [
    { name: 'TechCorp', logo: '🏢' },
    { name: 'InnovateLab', logo: '🔬' },
    { name: 'StartupHub', logo: '🚀' },
    { name: 'CloudFirst', logo: '☁️' },
    { name: 'DataFlow', logo: '📊' },
    { name: 'DevStudio', logo: '💻' },
    { name: 'Tech Solutions', logo: '🤖' },
    { name: 'CyberSafe', logo: '🔒' },
  ];

  return (
    <Box sx={{ py: 8, bgcolor: '#f7fafc' }}>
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
            Trusted Partners & Collaborators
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
            Leading companies worldwide trust our platform to find and verify
            top talent.
          </Typography>
        </Box>

        {/* Partner Logos Grid */}
        <Grid container spacing={3} justifyContent='center' alignItems='center'>
          {partners.map((partner, index) => (
            <Grid size={{ xs: 6, sm: 4, md: 3 }} key={index}>
              <Card
                sx={{
                  p: 3,
                  textAlign: 'center',
                  bgcolor: 'white',
                  border: '1px solid rgba(0,0,0,0.08)',
                  borderRadius: 3,
                  height: 120,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    borderColor: 'primary.main',
                  },
                }}
              >
                <Typography variant='h2' sx={{ fontSize: '2.5rem', mb: 1 }}>
                  {partner.logo}
                </Typography>
                <Typography
                  variant='body2'
                  sx={{
                    color: '#4a5568',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                  }}
                >
                  {partner.name}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography
            variant='body1'
            sx={{
              color: '#4a5568',
              fontStyle: 'italic',
            }}
          >
            Join 500+ companies already using our platform
          </Typography>

          <Link href='/recruiter'>
            <Button
              variant='outlined'
              size='large'
              sx={{
                mt: 3,
                color: 'primary.main',
                borderColor: 'primary.main',
                py: 1.5,
                px: 4,
                borderRadius: 3,
                fontWeight: 600,
                '&:hover': {
                  borderColor: 'primary.main',
                  bgcolor: 'rgba(102, 126, 234, 0.1)',
                },
              }}
            >
              Become a Partner
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
}
