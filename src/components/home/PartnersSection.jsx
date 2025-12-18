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
            Leading companies worldwide trust our platform to help shape the future of talent acquisition.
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

          <Link href='/partners'>
            <Button
              variant='contained'
              size='large'
              sx={{
                mt: 3,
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
                  background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent)',
                  transform: 'rotate(45deg)',
                  animation: 'shine 2s ease-in-out infinite',
                },
                '&:hover': {
                  transform: 'translateY(-4px) scale(1.05)',
                  boxShadow: '0 12px 32px rgba(78, 205, 196, 0.6)',
                  background: 'linear-gradient(135deg, #5eddd4 0%, #54b3b0 100%)',
                },
                '&:active': {
                  transform: 'translateY(-2px) scale(1.02)',
                },
                '@keyframes glow': {
                  '0%, 100%': {
                    boxShadow: '0 8px 24px rgba(78, 205, 196, 0.4)',
                  },
                  '50%': {
                    boxShadow: '0 12px 32px rgba(78, 205, 196, 0.7), 0 0 20px rgba(78, 205, 196, 0.5)',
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
        </Box>
      </Container>
    </Box>
  );
}
