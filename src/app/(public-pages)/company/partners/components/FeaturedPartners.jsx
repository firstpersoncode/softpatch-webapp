import {
  Box,
  Container,
  Typography,
  Grid,
  Stack,
  Avatar,
  Chip,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';

const partners = [
  {
    name: 'UlvenTech',
    logo: 'UT',
    type: 'Technology Partner',
    description: 'Advanced recruitment software solutions',
  },
  {
    name: 'KINESSO',
    logo: 'KN',
    type: 'Technology Partner',
    description: 'HRIS system integration for unified employee data',
  },
];

export default function FeaturedPartners() {
  return (
    <Box
      sx={{
        py: { xs: 10, md: 14 },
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
            'radial-gradient(circle at 70% 40%, rgba(255, 255, 255, 0.12) 0%, transparent 50%)',
          animation: 'pulse 7s ease-in-out infinite',
        },
        '@keyframes pulse': {
          '0%, 100%': { opacity: 0.8 },
          '50%': { opacity: 1 },
        },
      }}
    >
      <Container maxWidth='lg' sx={{ position: 'relative', zIndex: 1 }}>
        <Stack spacing={7}>
          <Box sx={{ textAlign: 'center' }}>
            <Chip
              icon={<StarIcon sx={{ fontSize: '1rem !important' }} />}
              label='SUCCESS STORIES'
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
              variant='h2'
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
              Featured Partners
            </Typography>
            <Typography
              variant='h6'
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
              Meet some of our trusted partners helping customers succeed
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              mt: 8,
              gap: 4,
              flexWrap: 'wrap',
            }}
          >
            {partners.map((partner, index) => (
              <Box
                key={index}
                sx={{
                  p: 4,
                  height: '100%',
                  minHeight: 200,
                  minWidth: 200,
                  width: 220,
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
            ))}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
