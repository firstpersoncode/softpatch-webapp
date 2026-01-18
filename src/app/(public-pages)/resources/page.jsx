import { Box, Container, Stack, Typography, Grid } from '@mui/material';
import {
  HelpOutline as HelpIcon,
  Email as EmailIcon,
  Chat as ChatIcon,
  WorkOutline as WorkIcon,
  PersonOutline as PersonIcon,
} from '@mui/icons-material';
import Header from '@/components/Header';
import Footer from '@/components/publicPages/home/Footer';
import HelpHero from '@/components/publicPages/help/HelpHero';
import HelpClient from '@/components/publicPages/help/HelpClient';
import { APP_NAME, THEME_PRIMARY_COLOR } from '@/utils/constants';
import HeaderMenu from '@/components/HeaderMenu';
import { FAQ } from '@/utils/faq';
import HelpCards from '@/components/publicPages/help/HelpCards';

// Helper function to convert hex to rgba
const hexToRgba = (hex, alpha) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// Generate theme colors from primary
const PRIMARY_COLOR = THEME_PRIMARY_COLOR;
const PRIMARY_DARK = '#5A7A47';
const PRIMARY_LIGHT = '#8AB86F';

const helpCards = [
  {
    title: 'Email Support',
    href: `mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}`,
    description: 'Get help from our support team via email',
    icon: <EmailIcon sx={{ fontSize: 40 }} />,
    action: 'Contact Us',
  },
  {
    title: 'Live Chat',
    href: `https://wa.me/${process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP?.replace(
      '+',
      ''
    )}?text=I'm%20looking%20for%20help%20with%20${APP_NAME}`,
    description: 'Chat with us in real-time for quick answers',
    icon: <ChatIcon sx={{ fontSize: 40 }} />,
    action: 'Start Chat',
  },
];

export async function generateMetadata(_, parent) {
  const previousImages = (await parent).openGraph?.images || [];
  return {
    title: 'Help - Support and FAQs for ' + APP_NAME,
    description:
      'Find answers to common questions and get support for using ' +
      APP_NAME +
      '.',
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/resources`,
    openGraph: {
      images: [
        process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
        ...previousImages,
      ],
    },
  };
}

export default function HelpPage() {
  return (
    <Box sx={{ height: '100vh', overflow: 'auto', bgcolor: '#f8fafc' }}>
      {/* Sticky Header */}
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          bgcolor: '#f8fafc',
          zIndex: 1000,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth='lg'>
          <Header
            actions={
              <HeaderMenu
                menu={[
                  { label: 'Home', href: '/' },
                  { label: 'Help', href: '/resources' },
                  { label: 'Blog', href: '/resources/blog' },
                  { label: 'Case Studies', href: '/resources/case-studies' },
                ]}
              />
            }
          />
        </Container>
      </Box>

      <HelpHero />
      <HelpClient faqCategories={FAQ} helpCards={helpCards} />

      {/* Blog Section */}
      <Box
        sx={{
          py: { xs: 6, sm: 8 },
          background: 'linear-gradient(180deg, #f8fafc 0%, #e8f0e8 100%)',
          position: 'relative',
        }}
      >
        <Container maxWidth='lg'>
          <Grid container spacing={6} alignItems='center'>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant='h2'
                sx={{
                  fontSize: { xs: '2.5rem', sm: '4rem' },
                  fontWeight: 900,
                  mb: 4,
                  background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_DARK} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Our Blog
              </Typography>
              <Typography
                variant='h6'
                sx={{
                  color: 'text.secondary',
                  lineHeight: 1.9,
                  mb: 4,
                  fontSize: { xs: '1.05rem', sm: '1.15rem' },
                }}
              >
                Stay updated with the latest insights, tips, and trends in
                recruitment, hiring, and talent management. Discover expert
                advice and industry news.
              </Typography>
              <Box
                component='a'
                href='/resources/blog'
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_DARK} 100%)`,
                  color: 'white',
                  px: 5,
                  py: 2.5,
                  borderRadius: 50,
                  fontWeight: 800,
                  fontSize: '1.05rem',
                  textDecoration: 'none',
                  boxShadow: `0 15px 40px ${hexToRgba(PRIMARY_COLOR, 0.3)}`,
                  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  '&:hover': {
                    transform: 'translateY(-5px) scale(1.05)',
                    boxShadow: `0 25px 60px ${hexToRgba(PRIMARY_COLOR, 0.5)}`,
                  },
                }}
              >
                Read Articles
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  background: 'white',
                  border: `2px solid ${hexToRgba(PRIMARY_COLOR, 0.2)}`,
                  borderRadius: 5,
                  p: 6,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.5s ease',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    borderColor: `${hexToRgba(PRIMARY_COLOR, 0.6)}`,
                    boxShadow: `0 25px 70px ${hexToRgba(PRIMARY_COLOR, 0.2)}`,
                  },
                }}
              >
                <Stack spacing={3}>
                  {[
                    'Industry Insights',
                    'Hiring Best Practices',
                    'Tech Trends',
                  ].map((item, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_LIGHT} 100%)`,
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontWeight: 900,
                          fontSize: '1.25rem',
                        }}
                      >
                        ✓
                      </Box>
                      <Typography
                        sx={{
                          color: 'text.primary',
                          fontSize: '1.1rem',
                          fontWeight: 600,
                        }}
                      >
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Case Studies Section */}
      <Box
        sx={{
          py: { xs: 6, sm: 8 },
          background: 'linear-gradient(180deg, #e8f0e8 0%, #f8fafc 100%)',
          position: 'relative',
        }}
      >
        <Container maxWidth='lg'>
          <Grid container spacing={6} alignItems='center'>
            <Grid size={{ xs: 12, md: 6 }} sx={{ order: { xs: 2, md: 1 } }}>
              <Box
                sx={{
                  background: 'white',
                  border: `2px solid ${hexToRgba(PRIMARY_LIGHT, 0.2)}`,
                  borderRadius: 5,
                  p: 6,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.5s ease',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    borderColor: `${hexToRgba(PRIMARY_LIGHT, 0.6)}`,
                    boxShadow: `0 25px 70px ${hexToRgba(PRIMARY_LIGHT, 0.2)}`,
                  },
                }}
              >
                <Stack spacing={3}>
                  {[
                    'Success Stories',
                    'Real Results',
                    'Client Testimonials',
                  ].map((item, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          background: `linear-gradient(135deg, ${PRIMARY_LIGHT} 0%, ${PRIMARY_COLOR} 100%)`,
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontWeight: 900,
                          fontSize: '1.25rem',
                        }}
                      >
                        ✓
                      </Box>
                      <Typography
                        sx={{
                          color: 'text.primary',
                          fontSize: '1.1rem',
                          fontWeight: 600,
                        }}
                      >
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }} sx={{ order: { xs: 1, md: 2 } }}>
              <Typography
                variant='h2'
                sx={{
                  fontSize: { xs: '2.5rem', sm: '4rem' },
                  fontWeight: 900,
                  mb: 4,
                  background: `linear-gradient(135deg, ${PRIMARY_LIGHT} 0%, ${PRIMARY_COLOR} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Case Studies
              </Typography>
              <Typography
                variant='h6'
                sx={{
                  color: 'text.secondary',
                  lineHeight: 1.9,
                  mb: 4,
                  fontSize: { xs: '1.05rem', sm: '1.15rem' },
                }}
              >
                Explore how companies like yours have transformed their hiring
                process with {APP_NAME}. Learn from real success stories and
                proven strategies.
              </Typography>
              <Box
                component='a'
                href='/resources/case-studies'
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  background: `linear-gradient(135deg, ${PRIMARY_LIGHT} 0%, ${PRIMARY_COLOR} 100%)`,
                  color: 'white',
                  px: 5,
                  py: 2.5,
                  borderRadius: 50,
                  fontWeight: 800,
                  fontSize: '1.05rem',
                  textDecoration: 'none',
                  boxShadow: `0 15px 40px ${hexToRgba(PRIMARY_LIGHT, 0.3)}`,
                  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  '&:hover': {
                    transform: 'translateY(-5px) scale(1.05)',
                    boxShadow: `0 25px 60px ${hexToRgba(PRIMARY_LIGHT, 0.5)}`,
                  },
                }}
              >
                View Case Studies
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth='lg' sx={{ py: 4 }}>
        <HelpCards cards={helpCards} />
      </Container>

      <Footer />
    </Box>
  );
}
