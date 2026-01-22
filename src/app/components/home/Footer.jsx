import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  IconButton,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  MailOutline,
  Instagram,
  Facebook,
  X,
  ExpandMore,
} from '@mui/icons-material';
import Logo from '@/app/components/Logo';
import { APP_NAME, THEME_PRIMARY_COLOR } from '@/app/utils/constants';
import Link from 'next/link';

export default function Footer() {
  const footerLinks = {
    Platform: [
      { label: 'Home', href: '/' },
      { label: 'Openings', href: '/openings' },
      { label: 'For Job Seekers', href: '/for-talent' },
      { label: 'For Recruiters', href: '/for-recruiter' },
    ],
    Resources: [
      { label: 'Help Center', href: '/resources' },
      { label: 'Blog', href: '/resources/blog' },
      { label: 'Case Studies', href: '/resources/case-studies' },
      // { label: 'API Documentation', href: '/api-docs' },
    ],
    Company: [
      { label: 'About Us', href: '/company' },
      { label: 'Partners', href: '/company/partners' },
      { label: 'Careers', href: '/company/careers' },
      { label: 'Press', href: '/company/press' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '/legal/privacy-policy' },
      { label: 'Terms of Service', href: '/legal/terms-of-service' },
      { label: 'GDPR', href: '/legal/gdpr' },
    ],
  };

  return (
    <Box sx={{ bgcolor: '#2d3748', color: 'white' }}>
      <Container maxWidth='lg' sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ mb: 4 }}>
              <Link href='/'>
                <Logo textColor='white' />
              </Link>
              <Typography
                variant='body1'
                sx={{
                  mt: 2,
                  mb: 3,
                  color: 'rgba(255,255,255,0.8)',
                  lineHeight: 1.6,
                  textAlign: { xs: 'center', sm: 'left' },
                }}
              >
                The leading platform for sourcing, screening, and matching top
                talent with perfect opportunities through smart automation and
                verified skill assessments.
              </Typography>

              <Stack
                direction='row'
                spacing={2}
                sx={{ justifyContent: { xs: 'center', sm: 'flex-start' } }}
              >
                <Link href={`mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}`}>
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
                </Link>
                <Link href='https://twitter.com' target='_blank'>
                  <IconButton
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.1)',
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'rgba(255,255,255,0.2)',
                      },
                    }}
                  >
                    <X />
                  </IconButton>
                </Link>

                <Link href='https://facebook.com' target='_blank'>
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
                </Link>

                <Link href='https://instagram.com' target='_blank'>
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
                </Link>
              </Stack>
            </Box>
          </Grid>

          {/* Footer Links - Mobile Accordion */}
          <Grid size={{ xs: 12 }} sx={{ display: { xs: 'block', md: 'none' } }}>
            {Object.entries(footerLinks).map(([category, links], index) => (
              <Accordion
                key={category}
                defaultExpanded={index === 0}
                sx={{
                  bgcolor: 'transparent',
                  boxShadow: 'none',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                  '&:before': {
                    display: 'none',
                  },
                  '&:first-of-type': {
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMore sx={{ color: 'white' }} />}
                  sx={{
                    px: 0,
                    '& .MuiAccordionSummary-content': {
                      my: 2,
                    },
                  }}
                >
                  <Typography
                    variant='h6'
                    sx={{
                      fontWeight: 600,
                      color: 'white',
                    }}
                  >
                    {category}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 0, pb: 2 }}>
                  <Stack spacing={1.5}>
                    {links.map((link) => (
                      <Link key={link.href} href={link.href}>
                        <Typography
                          variant='body2'
                          sx={{
                            color: 'rgba(255,255,255,0.7)',
                            cursor: 'pointer',
                            '&:hover': {
                              color: 'white',
                            },
                            fontSize: '1rem',
                            transition: 'color 0.2s ease',
                          }}
                        >
                          {link.label}
                        </Typography>
                      </Link>
                    ))}
                  </Stack>
                </AccordionDetails>
              </Accordion>
            ))}
          </Grid>

          {/* Footer Links - Desktop Grid */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <Grid
              size={{ xs: 12, sm: 6, md: 2 }}
              key={category}
              sx={{ display: { xs: 'none', md: 'block' } }}
            >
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
                  <Link key={link.href} href={link.href}>
                    <Typography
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
                      {link.label}
                    </Typography>
                  </Link>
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
            borderTop: { xs: 'none', sm: '1px solid rgba(255,255,255,0.1)' },
          }}
        >
          <Grid container spacing={4} alignItems='flex-end'>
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
                      outline: `2px solid ${THEME_PRIMARY_COLOR}`,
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
            © 2025 <Link href='/'>{APP_NAME}</Link>. All rights reserved.
            <br />
            Made with ❤️ for better hiring experiences.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
