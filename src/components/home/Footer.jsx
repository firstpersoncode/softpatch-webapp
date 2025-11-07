'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  IconButton,
  useTheme,
  Stack,
} from '@mui/material';
import { MailOutline, Twitter, Instagram, Facebook } from '@mui/icons-material';
import Logo from '@/components/Logo';

export default function Footer() {
  const theme = useTheme();
  const footerLinks = {
    Platform: [
      'For Job Seekers',
      'For Companies',
      'Skill Assessments',
      'How It Works',
    ],
    Resources: ['Help Center', 'Blog', 'Case Studies', 'API Documentation'],
    Company: ['About Us', 'Careers', 'Press', 'Partners'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
  };

  return (
    <Box sx={{ bgcolor: '#2d3748', color: 'white' }}>
      <Container maxWidth='lg' sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ mb: 4 }}>
              <Logo textColor='white' />
              <Typography
                variant='body1'
                sx={{
                  mt: 3,
                  mb: 3,
                  color: 'rgba(255,255,255,0.8)',
                  lineHeight: 1.6,
                }}
              >
                The leading platform for sourcing, screening, and matching top
                talent with perfect opportunities through smart automation and
                verified skill assessments.
              </Typography>

              <Stack direction='row' spacing={2}>
                <IconButton
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.2)',
                    },
                  }}
                >
                  <MailOutline />
                </IconButton>
                <IconButton
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.2)',
                    },
                  }}
                >
                  <Twitter />
                </IconButton>
                <IconButton
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.2)',
                    },
                  }}
                >
                  <Facebook />
                </IconButton>
                <IconButton
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.2)',
                    },
                  }}
                >
                  <Instagram />
                </IconButton>
              </Stack>
            </Box>
          </Grid>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <Grid size={{ xs: 12, sm: 6, md: 2 }} key={category}>
              <Typography
                variant='h6'
                sx={{
                  fontWeight: 600,
                  mb: 2,
                  color: 'white',
                }}
              >
                {category}
              </Typography>
              <Stack spacing={1}>
                {links.map((link) => (
                  <Typography
                    key={link}
                    variant='body2'
                    sx={{
                      color: 'rgba(255,255,255,0.7)',
                      cursor: 'pointer',
                      '&:hover': {
                        color: 'white',
                      },
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {link}
                  </Typography>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>

        {/* Newsletter Signup */}
        <Box
          sx={{
            mt: 6,
            pt: 6,
            borderTop: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <Grid container spacing={4} alignItems='center'>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant='h6'
                sx={{
                  fontWeight: 600,
                  mb: 1,
                }}
              >
                Stay Updated
              </Typography>
              <Typography
                variant='body2'
                sx={{
                  color: 'rgba(255,255,255,0.7)',
                }}
              >
                Get the latest updates on new features, hiring trends, and
                platform improvements.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box
                  component='input'
                  placeholder='Enter your email'
                  sx={{
                    flex: 1,
                    p: 2,
                    borderRadius: 2,
                    border: 'none',
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    '&::placeholder': {
                      color: 'rgba(255,255,255,0.5)',
                    },
                    '&:focus': {
                      outline: `2px solid ${theme.palette.primary.main}`,
                    },
                  }}
                />
                <Button variant='contained'>Subscribe</Button>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Bottom Footer */}
        <Box
          sx={{
            mt: 6,
            pt: 4,
            borderTop: '1px solid rgba(255,255,255,0.1)',
            textAlign: 'center',
          }}
        >
          <Typography
            variant='body2'
            sx={{
              color: 'rgba(255,255,255,0.6)',
            }}
          >
            © 2025 Softpatch. All rights reserved. | Made with ❤️ for better
            hiring experiences.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
