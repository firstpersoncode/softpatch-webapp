import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Stack,
  Avatar,
} from '@mui/material';
import {
  Rocket as RocketIcon,
  Visibility as VisionIcon,
  FavoriteBorder as HeartIcon,
  Security as SecurityIcon,
  Public as GlobalIcon,
  EmojiObjects as InnovationIcon,
} from '@mui/icons-material';
import Header from '@/components/Header';
import Footer from '@/components/home/Footer';
import { APP_NAME, THEME_PRIMARY_COLOR } from '@/utils/constants';
import HeaderMenu from '@/components/HeaderMenu';
import ChatWindow from '@/components/home/ChatWindow';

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

const values = [
  {
    icon: <InnovationIcon sx={{ fontSize: 40 }} />,
    title: 'Innovation',
    description:
      'We continuously push boundaries to deliver cutting-edge solutions that transform how companies hire and how talent finds opportunities.',
  },
  {
    icon: <HeartIcon sx={{ fontSize: 40 }} />,
    title: 'People First',
    description:
      "Whether you're a recruiter or a job seeker, we put your needs at the center of everything we build and every decision we make.",
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 40 }} />,
    title: 'Trust & Transparency',
    description:
      'We believe in building relationships based on honesty, integrity, and clear communication at every step of the journey.',
  },
  {
    icon: <GlobalIcon sx={{ fontSize: 40 }} />,
    title: 'Diversity & Inclusion',
    description:
      "We're committed to creating a platform that connects diverse talent with opportunities, fostering inclusive workplaces worldwide.",
  },
];

const stats = [
  { value: '10,000+', label: 'Active Users' },
  { value: '5,000+', label: 'Companies' },
  { value: '50,000+', label: 'Job Matches' },
  { value: '95%', label: 'Satisfaction Rate' },
];

const team = [
  {
    name: 'Sarah Anderson',
    role: 'Co-Founder & CEO',
    bio: 'Former VP of Talent at leading tech companies. Passionate about revolutionizing recruitment.',
    avatar: '/team/sarah.jpg',
  },
  {
    name: 'Michael Chen',
    role: 'Co-Founder & CTO',
    bio: 'Serial entrepreneur with 15+ years building scalable platforms. Loves solving complex problems.',
    avatar: '/team/michael.jpg',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Head of Product',
    bio: 'Product leader with experience at Fortune 500 companies. Focused on user experience.',
    avatar: '/team/emily.jpg',
  },
  {
    name: 'David Kim',
    role: 'VP of Engineering',
    bio: 'Engineering veteran who has built systems serving millions of users across multiple industries.',
    avatar: '/team/david.jpg',
  },
];

const timeline = [
  {
    year: '2024',
    title: 'The Beginning',
    description: `${APP_NAME} was founded with a mission to simplify and modernize the hiring process for both recruiters and job seekers.`,
  },
  {
    year: '2025',
    title: 'Platform Launch',
    description:
      'We launched our beta platform with core features for job postings, applications, and talent matching.',
  },
  {
    year: '2026',
    title: 'Global Expansion',
    description:
      'Expanded to 25+ countries, helping companies build remote-first teams and connecting global talent.',
  },
  {
    year: '2027',
    title: 'Enterprise Solutions',
    description:
      'Launched enterprise-grade features for large organizations, including advanced analytics and team collaboration tools.',
  },
  {
    year: '2028',
    title: 'The Future',
    description:
      'Continuing to innovate with new features, partnerships, and tools that empower the future of work.',
  },
];

export async function generateMetadata(_, parent) {
  const previousImages = (await parent).openGraph?.images || [];
  return {
    title: 'About Us - Learn More About ' + APP_NAME,
    description:
      'Discover our mission, vision, and the team behind ' +
      APP_NAME +
      '. Learn how we are transforming the hiring process for recruiters and job seekers worldwide.',
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/company`,
    openGraph: {
      images: [
        process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
        ...previousImages,
      ],
    },
  };
}

export default function AboutPage() {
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
                  { label: 'About Us', href: '/company' },
                  { label: 'Partners', href: '/company/partners' },
                  { label: 'Careers', href: '/company/careers' },
                  { label: 'Press', href: '/company/press' },
                ]}
              />
            }
          />
        </Container>
      </Box>

      {/* Hero Section - Ultra Modern */}
      <Box
        sx={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          background: '#000000',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 20% 30%, ${hexToRgba(PRIMARY_COLOR, 0.4)} 0%, transparent 50%),
              radial-gradient(circle at 80% 70%, ${hexToRgba(PRIMARY_LIGHT, 0.3)} 0%, transparent 50%),
              radial-gradient(circle at 50% 50%, ${hexToRgba(PRIMARY_DARK, 0.2)} 0%, transparent 70%)
            `,
            animation: 'breathe 8s ease-in-out infinite',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.02) 50%, transparent 70%)',
            backgroundSize: '200% 200%',
            animation: 'shimmer 15s ease-in-out infinite',
          },
          '@keyframes breathe': {
            '0%, 100%': { opacity: 1, transform: 'scale(1)' },
            '50%': { opacity: 0.8, transform: 'scale(1.1)' },
          },
          '@keyframes shimmer': {
            '0%': { backgroundPosition: '200% 0%' },
            '100%': { backgroundPosition: '-200% 0%' },
          },
        }}
      >
        {/* Floating decorative elements */}
        <Box
          sx={{
            position: 'absolute',
            top: '15%',
            left: '8%',
            width: '300px',
            height: '300px',
            background: `radial-gradient(circle, ${hexToRgba(PRIMARY_COLOR, 0.3)} 0%, transparent 70%)`,
            filter: 'blur(60px)',
            animation: 'pulse 5s ease-in-out infinite',
            '@keyframes pulse': {
              '0%, 100%': { transform: 'scale(1)', opacity: 0.6 },
              '50%': { transform: 'scale(1.3)', opacity: 0.9 },
            },
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '20%',
            right: '12%',
            width: '400px',
            height: '400px',
            background: `radial-gradient(circle, ${hexToRgba(PRIMARY_LIGHT, 0.25)} 0%, transparent 70%)`,
            filter: 'blur(80px)',
            animation: 'pulse 6s ease-in-out infinite 1.5s',
          }}
        />

        <Container maxWidth='md' sx={{ position: 'relative', zIndex: 1 }}>
          <Box
            sx={{
              display: 'inline-block',
              px: 3,
              py: 1,
              mb: 4,
              borderRadius: 50,
              background: `linear-gradient(135deg, ${hexToRgba(PRIMARY_COLOR, 0.25)}, ${hexToRgba(PRIMARY_LIGHT, 0.25)})`,
              backdropFilter: 'blur(20px)',
              border: `2px solid ${hexToRgba(PRIMARY_COLOR, 0.4)}`,
              animation: 'fadeInDown 1s ease-out',
              '@keyframes fadeInDown': {
                from: { opacity: 0, transform: 'translateY(-30px)' },
                to: { opacity: 1, transform: 'translateY(0)' },
              },
            }}
          >
            <Typography
              sx={{
                color: PRIMARY_LIGHT,
                fontWeight: 700,
                fontSize: '0.9rem',
                letterSpacing: '2px',
                textTransform: 'uppercase',
              }}
            >
              ✨ Our Story
            </Typography>
          </Box>

          <Typography
            variant='h1'
            sx={{
              fontSize: { xs: '2.5rem', sm: '4.5rem' },
              fontWeight: 900,
              mb: 3,
              color: 'white',
              textShadow: `0 0 60px ${hexToRgba(PRIMARY_COLOR, 0.6)}`,
              lineHeight: 1.2,
              animation: 'fadeInUp 1s ease-out 0.2s backwards',
              '@keyframes fadeInUp': {
                from: { opacity: 0, transform: 'translateY(30px)' },
                to: { opacity: 1, transform: 'translateY(0)' },
              },
            }}
          >
            About {APP_NAME}
          </Typography>
          <Typography
            variant='h5'
            sx={{
              fontSize: { xs: '1.2rem', sm: '1.6rem' },
              color: 'rgba(255, 255, 255, 0.95)',
              lineHeight: 1.8,
              fontWeight: 400,
              maxWidth: '800px',
              mx: 'auto',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
              animation: 'fadeInUp 1s ease-out 0.4s backwards',
            }}
          >
            We&apos;re on a mission to connect exceptional talent with
            incredible opportunities, making hiring smarter, faster, and more
            human.
          </Typography>
        </Container>
      </Box>

      {/* Stats Section - Bento Grid Style */}
      <Box 
        sx={{ 
          py: { xs: 10, sm: 14 }, 
          background: 'linear-gradient(180deg, #282828ff 0%, #0a0a0a 50%, #3e3e3eff 100%)',
          position: 'relative',
        }}
      >
        <Container maxWidth='lg'>
          <Grid container spacing={3}>
            {stats.map((stat, index) => (
              <Grid size={{ xs: 6, sm: 3 }} key={index}>
                <Box
                  sx={{
                    position: 'relative',
                    textAlign: 'center',
                    p: { xs: 3, sm: 5 },
                    borderRadius: 4,
                    background: `linear-gradient(135deg, ${hexToRgba(PRIMARY_COLOR, 0.08)} 0%, ${hexToRgba(PRIMARY_DARK, 0.05)} 100%)`,
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${hexToRgba(PRIMARY_COLOR, 0.2)}`,
                    overflow: 'hidden',
                    transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    animation: `slideUp 0.8s ease-out ${index * 0.1}s backwards`,
                    cursor: 'pointer',
                    '@keyframes slideUp': {
                      from: { opacity: 0, transform: 'translateY(60px)' },
                      to: { opacity: 1, transform: 'translateY(0)' },
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: `linear-gradient(135deg, ${hexToRgba(PRIMARY_COLOR, 0.15)} 0%, ${hexToRgba(PRIMARY_LIGHT, 0.1)} 100%)`,
                      opacity: 0,
                      transition: 'opacity 0.5s ease',
                    },
                    '&:hover': {
                      transform: 'translateY(-15px) scale(1.05)',
                      borderColor: hexToRgba(PRIMARY_COLOR, 0.6),
                      boxShadow: `
                        0 30px 80px ${hexToRgba(PRIMARY_COLOR, 0.4)},
                        inset 0 0 60px ${hexToRgba(PRIMARY_COLOR, 0.1)}
                      `,
                      '&::before': {
                        opacity: 1,
                      },
                    },
                  }}
                >
                  <Typography
                    variant='h1'
                    sx={{
                      position: 'relative',
                      fontSize: { xs: '2rem', sm: '3rem' },
                      fontWeight: 900,
                      background: `linear-gradient(135deg, #ffffff 0%, ${PRIMARY_LIGHT} 100%)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      mb: 1,
                      textShadow: `0 0 40px ${hexToRgba(PRIMARY_COLOR, 0.5)}`,
                      zIndex: 1,
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography
                    variant='body1'
                    sx={{ 
                      position: 'relative',
                      color: 'rgba(255, 255, 255, 0.7)', 
                      fontWeight: 600,
                      fontSize: { xs: '0.9rem', sm: '1rem' },
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      zIndex: 1,
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Mission & Vision - Bold Cards */}
      <Box 
        sx={{ 
          py: { xs: 12, sm: 16 },
          position: 'relative',
          background: '#2c2c2cff',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth='lg'>
          <Typography
            variant='h2'
            sx={{
              fontSize: { xs: '3rem', sm: '4.5rem', lg: '5.5rem' },
              fontWeight: 900,
              textAlign: 'center',
              mb: 10,
              background: `linear-gradient(135deg, #ffffff 0%, ${PRIMARY_LIGHT} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: `0 0 60px ${hexToRgba(PRIMARY_COLOR, 0.4)}`,
            }}
          >
            Our North Star
          </Typography>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Card
                sx={{
                  height: '100%',
                  minHeight: '450px',
                  background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_DARK} 100%)`,
                  border: `2px solid ${hexToRgba(PRIMARY_COLOR, 0.3)}`,
                  borderRadius: 6,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                    opacity: 0,
                    transition: 'opacity 0.6s ease',
                  },
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    top: '-50%',
                    left: '-50%',
                    width: '200%',
                    height: '200%',
                    background: 'conic-gradient(from 0deg, transparent, rgba(255,255,255,0.1), transparent 30%)',
                    animation: 'rotate 8s linear infinite',
                  },
                  '@keyframes rotate': {
                    '0%': { transform: 'rotate(0deg)' },
                    '100%': { transform: 'rotate(360deg)' },
                  },
                  '&:hover': {
                    transform: 'translateY(-20px) scale(1.02)',
                    boxShadow: `
                      0 40px 100px ${hexToRgba(PRIMARY_COLOR, 0.6)},
                      inset 0 0 80px ${hexToRgba(PRIMARY_COLOR, 0.2)}
                    `,
                    borderColor: hexToRgba(PRIMARY_COLOR, 0.8),
                    '&::before': {
                      opacity: 1,
                    },
                  },
                }}
              >
                <CardContent sx={{ p: { xs: 5, sm: 7 }, position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 80,
                      height: 80,
                      bgcolor: 'rgba(255, 255, 255, 0.15)',
                      backdropFilter: 'blur(20px)',
                      borderRadius: 4,
                      mb: 4,
                      border: '2px solid rgba(255, 255, 255, 0.2)',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    }}
                  >
                    <RocketIcon sx={{ fontSize: 48, color: 'white' }} />
                  </Box>
                  <Typography 
                    variant='h3' 
                    sx={{ 
                      fontWeight: 900, 
                      fontSize: { xs: '2.5rem', sm: '3.5rem' },
                      color: 'white',
                      mb: 4,
                      textShadow: '0 4px 20px rgba(0,0,0,0.2)',
                    }}
                  >
                    Mission
                  </Typography>
                  <Typography
                    variant='body1'
                    sx={{
                      color: 'rgba(255, 255, 255, 0.95)',
                      lineHeight: 2,
                      fontSize: { xs: '1.1rem', sm: '1.25rem' },
                      fontWeight: 400,
                      flex: 1,
                    }}
                  >
                    To empower companies and individuals to find their perfect
                    match by providing intelligent, efficient, and transparent
                    recruitment tools that remove barriers and create
                    opportunities for everyone.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Card
                sx={{
                  height: '100%',
                  minHeight: '450px',
                  background: `linear-gradient(135deg, ${PRIMARY_LIGHT} 0%, ${PRIMARY_COLOR} 100%)`,
                  border: `2px solid ${hexToRgba(PRIMARY_LIGHT, 0.3)}`,
                  borderRadius: 6,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                    opacity: 0,
                    transition: 'opacity 0.6s ease',
                  },
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    top: '-50%',
                    right: '-50%',
                    width: '200%',
                    height: '200%',
                    background: 'conic-gradient(from 180deg, transparent, rgba(255,255,255,0.1), transparent 30%)',
                    animation: 'rotate 8s linear infinite reverse',
                  },
                  '&:hover': {
                    transform: 'translateY(-20px) scale(1.02)',
                    boxShadow: `
                      0 40px 100px ${hexToRgba(PRIMARY_LIGHT, 0.6)},
                      inset 0 0 80px ${hexToRgba(PRIMARY_LIGHT, 0.2)}
                    `,
                    borderColor: hexToRgba(PRIMARY_LIGHT, 0.8),
                    '&::before': {
                      opacity: 1,
                    },
                  },
                }}
              >
                <CardContent sx={{ p: { xs: 5, sm: 7 }, position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 80,
                      height: 80,
                      bgcolor: 'rgba(255, 255, 255, 0.15)',
                      backdropFilter: 'blur(20px)',
                      borderRadius: 4,
                      mb: 4,
                      border: '2px solid rgba(255, 255, 255, 0.2)',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    }}
                  >
                    <VisionIcon sx={{ fontSize: 48, color: 'white' }} />
                  </Box>
                  <Typography 
                    variant='h3' 
                    sx={{ 
                      fontWeight: 900, 
                      fontSize: { xs: '2.5rem', sm: '3.5rem' },
                      color: 'white',
                      mb: 4,
                      textShadow: '0 4px 20px rgba(0,0,0,0.2)',
                    }}
                  >
                    Vision
                  </Typography>
                  <Typography
                    variant='body1'
                    sx={{
                      color: 'rgba(255, 255, 255, 0.95)',
                      lineHeight: 2,
                      fontSize: { xs: '1.1rem', sm: '1.25rem' },
                      fontWeight: 400,
                      flex: 1,
                    }}
                  >
                    A world where every person has access to meaningful work
                    they love, and every company can build diverse, talented
                    teams that drive innovation and growth.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Values Section - Modern Grid */}
      <Box 
        sx={{ 
          py: { xs: 12, sm: 16 }, 
          background: 'linear-gradient(180deg, #2c2c2cff 0%, #0a0a0a 100%)',
          position: 'relative',
        }}
      >
        <Container maxWidth='lg'>
          <Box sx={{ textAlign: 'center', mb: 12 }}>
            <Typography
              variant='h2'
              sx={{
                fontSize: { xs: '3rem', sm: '4.5rem', lg: '5.5rem' },
                fontWeight: 900,
                mb: 3,
                background: `linear-gradient(135deg, #ffffff 0%, ${PRIMARY_LIGHT} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: `0 0 60px ${hexToRgba(PRIMARY_COLOR, 0.4)}`,
              }}
            >
              Our Values
            </Typography>
            <Typography
              variant='h5'
              sx={{
                fontSize: { xs: '1.15rem', sm: '1.35rem' },
                color: 'rgba(255, 255, 255, 0.6)',
                maxWidth: '700px',
                margin: '0 auto',
                fontWeight: 400,
              }}
            >
              The principles that guide everything we do
            </Typography>
          </Box>
          <Grid container spacing={3}>
            {values.map((value, index) => (
              <Grid size={{ xs: 12, sm: 6 }} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    background: `linear-gradient(135deg, ${hexToRgba(PRIMARY_COLOR, 0.05)} 0%, ${hexToRgba(PRIMARY_DARK, 0.02)} 100%)`,
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${hexToRgba(PRIMARY_COLOR, 0.2)}`,
                    borderRadius: 5,
                    boxShadow: 'none',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    animation: `revealCard 0.8s ease-out ${index * 0.15}s backwards`,
                    '@keyframes revealCard': {
                      from: { 
                        opacity: 0, 
                        transform: 'scale(0.85) rotateX(20deg)',
                      },
                      to: { opacity: 1, transform: 'scale(1) rotateX(0deg)' },
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: `linear-gradient(135deg, ${hexToRgba(PRIMARY_COLOR, 0.1)} 0%, ${hexToRgba(PRIMARY_LIGHT, 0.08)} 100%)`,
                      opacity: 0,
                      transition: 'opacity 0.5s ease',
                    },
                    '&:hover': {
                      transform: 'translateY(-15px) scale(1.02)',
                      borderColor: `${hexToRgba(PRIMARY_COLOR, 0.6)}`,
                      boxShadow: `
                        0 30px 80px ${hexToRgba(PRIMARY_COLOR, 0.4)},
                        inset 0 0 60px ${hexToRgba(PRIMARY_COLOR, 0.08)}
                      `,
                      '&::before': {
                        opacity: 1,
                      },
                    },
                  }}
                >
                  <CardContent sx={{ p: { xs: 5, sm: 6 }, position: 'relative', zIndex: 1 }}>
                    <Box
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 70,
                        height: 70,
                        background: `linear-gradient(135deg, ${hexToRgba(PRIMARY_COLOR, 0.2)} 0%, ${hexToRgba(PRIMARY_LIGHT, 0.15)} 100%)`,
                        backdropFilter: 'blur(10px)',
                        borderRadius: 4,
                        border: `2px solid ${hexToRgba(PRIMARY_COLOR, 0.3)}`,
                        mb: 4,
                        transition: 'all 0.4s ease',
                        '.MuiCard-root:hover &': {
                          transform: 'scale(1.15) rotate(-5deg)',
                          background: `linear-gradient(135deg, ${hexToRgba(PRIMARY_COLOR, 0.3)} 0%, ${hexToRgba(PRIMARY_LIGHT, 0.25)} 100%)`,
                        },
                      }}
                    >
                      <Box sx={{ color: PRIMARY_LIGHT, fontSize: '2rem' }}>{value.icon}</Box>
                    </Box>
                    <Typography 
                      variant='h4' 
                      sx={{ 
                        fontWeight: 800, 
                        mb: 3,
                        fontSize: { xs: '1.75rem', sm: '2rem' },
                        color: 'white',
                      }}
                    >
                      {value.title}
                    </Typography>
                    <Typography
                      variant='body1'
                      sx={{ 
                        color: 'rgba(255, 255, 255, 0.7)', 
                        lineHeight: 1.9,
                        fontSize: '1.05rem',
                      }}
                    >
                      {value.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Our Story / Timeline - Ultra Modern */}
      <Box 
        sx={{ 
          py: { xs: 12, sm: 16 },
          background: 'linear-gradient(180deg, #2c2c2cff 0%, #0a0a0a 100%)',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `radial-gradient(circle at 30% 20%, ${hexToRgba(PRIMARY_COLOR, 0.15)} 0%, transparent 50%), radial-gradient(circle at 70% 80%, ${hexToRgba(PRIMARY_LIGHT, 0.1)} 0%, transparent 50%)`,
            animation: 'breathe 10s ease-in-out infinite',
          },
          '@keyframes breathe': {
            '0%, 100%': { opacity: 0.5 },
            '50%': { opacity: 1 },
          },
        }}
      >
        <Container maxWidth='lg' sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ textAlign: 'center', mb: 12 }}>
            <Typography
              variant='h2'
              sx={{
                fontSize: { xs: '3rem', sm: '4.5rem', lg: '5.5rem' },
                fontWeight: 900,
                mb: 3,
                background: `linear-gradient(135deg, #ffffff 0%, ${PRIMARY_LIGHT} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: `0 0 60px ${hexToRgba(PRIMARY_COLOR, 0.4)}`,
              }}
            >
              Our Journey
            </Typography>
            <Typography
              variant='h5'
              sx={{
                color: 'rgba(255, 255, 255, 0.6)',
                maxWidth: 700,
                mx: 'auto',
                fontSize: { xs: '1.1rem', sm: '1.3rem' },
                lineHeight: 1.8,
              }}
            >
              From startup to global platform, here&apos;s how we evolved
            </Typography>
          </Box>
          
          <Stack spacing={6}>
            {timeline.map((item, index) => (
              <Box
                key={index}
                sx={{
                  background: `linear-gradient(135deg, ${hexToRgba(PRIMARY_COLOR, 0.08)} 0%, ${hexToRgba(PRIMARY_DARK, 0.05)} 100%)`,
                  backdropFilter: 'blur(20px)',
                  p: { xs: 5, sm: 6 },
                  borderRadius: 5,
                  border: `2px solid ${hexToRgba(PRIMARY_COLOR, 0.2)}`,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  animation: `slideInTimeline 0.8s ease-out ${index * 0.2}s backwards`,
                  '@keyframes slideInTimeline': {
                    from: { opacity: 0, transform: 'translateY(60px)' },
                    to: { opacity: 1, transform: 'translateY(0)' },
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: 8,
                    background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_LIGHT} 100%)`,
                    transition: 'width 0.5s ease',
                  },
                  '&:hover': {
                    transform: 'translateX(20px)',
                    borderColor: `${hexToRgba(PRIMARY_COLOR, 0.6)}`,
                    boxShadow: `0 30px 80px ${hexToRgba(PRIMARY_COLOR, 0.4)}`,
                    '&::before': {
                      width: '100%',
                      opacity: 0.08,
                    },
                  },
                }}
              >
                <Grid container spacing={4} alignItems='center'>
                  <Grid size={{ xs: 12, sm: 'auto' }}>
                    <Box
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        px: 4,
                        py: 2,
                        borderRadius: 50,
                        background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_DARK} 100%)`,
                        boxShadow: `0 15px 40px ${hexToRgba(PRIMARY_COLOR, 0.4)}`,
                      }}
                    >
                      <Typography
                        variant='h3'
                        sx={{
                          fontWeight: 900,
                          color: 'white',
                          fontSize: { xs: '1.75rem', sm: '2rem' },
                        }}
                      >
                        {item.year}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12, sm: true }}>
                    <Typography 
                      variant='h4' 
                      sx={{ 
                        fontWeight: 800, 
                        mb: 2,
                        fontSize: { xs: '1.75rem', sm: '2rem' },
                        color: 'white',
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant='body1'
                      sx={{ 
                        color: 'rgba(255, 255, 255, 0.7)', 
                        lineHeight: 2,
                        fontSize: { xs: '1.05rem', sm: '1.15rem' },
                      }}
                    >
                      {item.description}
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* Team Section - Bold Modern Cards */}
      <Box 
        sx={{ 
          py: { xs: 12, sm: 16 }, 
          background: 'linear-gradient(180deg, #0a0a0a 0%, #2d2d2dff 100%)',
          position: 'relative',
        }}
      >
        <Container maxWidth='lg'>
          <Box sx={{ textAlign: 'center', mb: 12 }}>
            <Typography
              variant='h2'
              sx={{
                fontSize: { xs: '3rem', sm: '4.5rem', lg: '5.5rem' },
                fontWeight: 900,
                mb: 3,
                background: `linear-gradient(135deg, #ffffff 0%, ${PRIMARY_LIGHT} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textShadow: `0 0 60px ${hexToRgba(PRIMARY_COLOR, 0.4)}`,
              }}
            >
              Meet The Team
            </Typography>
            <Typography
              variant='h5'
              sx={{
                color: 'rgba(255, 255, 255, 0.6)',
                maxWidth: 700,
                mx: 'auto',
                fontSize: { xs: '1.1rem', sm: '1.3rem' },
                lineHeight: 1.8,
              }}
            >
              The brilliant minds building the future of recruitment
            </Typography>
          </Box>
          
          <Grid container spacing={4}>
            {team.map((member, index) => (
              <Grid size={{ xs: 12, sm: 6, sm: 3 }} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    background: `linear-gradient(135deg, ${hexToRgba(PRIMARY_COLOR, 0.05)} 0%, ${hexToRgba(PRIMARY_DARK, 0.02)} 100%)`,
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${hexToRgba(PRIMARY_COLOR, 0.2)}`,
                    borderRadius: 5,
                    boxShadow: 'none',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    animation: `revealMember 0.8s ease-out ${index * 0.15}s backwards`,
                    '@keyframes revealMember': {
                      from: { opacity: 0, transform: 'scale(0.8)' },
                      to: { opacity: 1, transform: 'scale(1)' },
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_DARK} 100%)`,
                      opacity: 0,
                      transition: 'opacity 0.5s ease',
                      zIndex: 0,
                    },
                    '&:hover': {
                      transform: 'translateY(-20px) scale(1.03)',
                      borderColor: `${hexToRgba(PRIMARY_COLOR, 0.6)}`,
                      boxShadow: `0 30px 80px ${hexToRgba(PRIMARY_COLOR, 0.5)}`,
                      '&::before': {
                        opacity: 1,
                      },
                      '& .MuiAvatar-root': {
                        transform: 'scale(1.15)',
                        boxShadow: `0 20px 50px ${hexToRgba(PRIMARY_COLOR, 0.6)}`,
                      },
                      '& .member-name, & .member-role': {
                        color: 'white',
                      },
                    },
                  }}
                >
                  <CardContent sx={{ p: 4, position: 'relative', zIndex: 1 }}>
                    <Avatar
                      sx={{
                        width: 100,
                        height: 100,
                        mx: 'auto',
                        mb: 3,
                        background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_LIGHT} 100%)`,
                        fontSize: '2.5rem',
                        fontWeight: 700,
                        border: `4px solid ${hexToRgba(PRIMARY_COLOR, 0.3)}`,
                        boxShadow: `0 10px 30px ${hexToRgba(PRIMARY_COLOR, 0.3)}`,
                        transition: 'all 0.4s ease',
                      }}
                    >
                      {member.name.charAt(0)}
                    </Avatar>
                    <Typography 
                      className="member-name"
                      variant='h6' 
                      sx={{ 
                        fontWeight: 800, 
                        mb: 1,
                        fontSize: '1.15rem',
                        color: 'white',
                        transition: 'color 0.3s ease',
                      }}
                    >
                      {member.name}
                    </Typography>
                    <Typography
                      className="member-role"
                      variant='body2'
                      sx={{ 
                        color: PRIMARY_LIGHT, 
                        fontWeight: 700, 
                        mb: 0,
                        fontSize: '0.85rem',
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase',
                        transition: 'color 0.3s ease',
                      }}
                    >
                      {member.role}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Partnerships Section */}
      <Box 
        sx={{ 
          py: { xs: 12, sm: 16 },
          background: 'linear-gradient(180deg, #2d2d2dff 0%, #0a0a0a 100%)',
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
                  background: `linear-gradient(135deg, #ffffff 0%, ${PRIMARY_LIGHT} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Partner With Us
              </Typography>
              <Typography
                variant='h6'
                sx={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  lineHeight: 1.9,
                  mb: 4,
                  fontSize: { xs: '1.05rem', sm: '1.15rem' },
                }}
              >
                Join our partner ecosystem and grow together. We collaborate with technology partners, resellers, and consultants to deliver exceptional value to our customers.
              </Typography>
              <Box
                component='a'
                href='/company/partners'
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
                  boxShadow: `0 15px 40px ${hexToRgba(PRIMARY_COLOR, 0.5)}`,
                  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  '&:hover': {
                    transform: 'translateY(-5px) scale(1.05)',
                    boxShadow: `0 25px 60px ${hexToRgba(PRIMARY_COLOR, 0.7)}`,
                  },
                }}
              >
                Explore Partnerships
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  background: `linear-gradient(135deg, ${hexToRgba(PRIMARY_COLOR, 0.08)} 0%, ${hexToRgba(PRIMARY_DARK, 0.05)} 100%)`,
                  backdropFilter: 'blur(20px)',
                  border: `2px solid ${hexToRgba(PRIMARY_COLOR, 0.2)}`,
                  borderRadius: 5,
                  p: 6,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.5s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    borderColor: `${hexToRgba(PRIMARY_COLOR, 0.6)}`,
                    boxShadow: `0 25px 70px ${hexToRgba(PRIMARY_COLOR, 0.3)}`,
                  },
                }}
              >
                <Stack spacing={3}>
                  {['Technology Integration', 'Reseller Programs', 'Consulting Services'].map((item, idx) => (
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
                          color: 'white',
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

      {/* Careers Section */}
      <Box 
        sx={{ 
          py: { xs: 12, sm: 16 },
          background: 'linear-gradient(180deg, #0a0a0a 0%, #2c2c2cff 100%)',
          position: 'relative',
        }}
      >
        <Container maxWidth='lg'>
          <Grid container spacing={6} alignItems='center'>
            <Grid size={{ xs: 12, md: 6 }} sx={{ order: { xs: 2, md: 1 } }}>
              <Box
                sx={{
                  background: `linear-gradient(135deg, ${hexToRgba(PRIMARY_LIGHT, 0.08)} 0%, ${hexToRgba(PRIMARY_COLOR, 0.05)} 100%)`,
                  backdropFilter: 'blur(20px)',
                  border: `2px solid ${hexToRgba(PRIMARY_LIGHT, 0.2)}`,
                  borderRadius: 5,
                  p: 6,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.5s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    borderColor: `${hexToRgba(PRIMARY_LIGHT, 0.6)}`,
                    boxShadow: `0 25px 70px ${hexToRgba(PRIMARY_LIGHT, 0.3)}`,
                  },
                }}
              >
                <Stack spacing={3}>
                  {['Remote-First Culture', 'Growth Opportunities', 'Competitive Benefits'].map((item, idx) => (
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
                          color: 'white',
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
                  background: `linear-gradient(135deg, #ffffff 0%, ${PRIMARY_LIGHT} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Join Our Team
              </Typography>
              <Typography
                variant='h6'
                sx={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  lineHeight: 1.9,
                  mb: 4,
                  fontSize: { xs: '1.05rem', sm: '1.15rem' },
                }}
              >
                We&apos;re always looking for talented individuals who are passionate about transforming the future of work. Explore exciting career opportunities and join our global team.
              </Typography>
              <Box
                component='a'
                href='/company/careers'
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
                  boxShadow: `0 15px 40px ${hexToRgba(PRIMARY_LIGHT, 0.5)}`,
                  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  '&:hover': {
                    transform: 'translateY(-5px) scale(1.05)',
                    boxShadow: `0 25px 60px ${hexToRgba(PRIMARY_LIGHT, 0.7)}`,
                  },
                }}
              >
                View Open Positions
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Press Section */}
      <Box 
        sx={{ 
          py: { xs: 12, sm: 16 },
          background: 'linear-gradient(180deg, #2c2c2cff 0%, #161616ff 100%)',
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
                  background: `linear-gradient(135deg, #ffffff 0%, ${PRIMARY_COLOR} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Press & Media
              </Typography>
              <Typography
                variant='h6'
                sx={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  lineHeight: 1.9,
                  mb: 4,
                  fontSize: { xs: '1.05rem', sm: '1.15rem' },
                }}
              >
                Get the latest news, press releases, and media resources. Learn about our milestones, product launches, and company updates.
              </Typography>
              <Box
                component='a'
                href='/company/press'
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
                  boxShadow: `0 15px 40px ${hexToRgba(PRIMARY_COLOR, 0.5)}`,
                  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  '&:hover': {
                    transform: 'translateY(-5px) scale(1.05)',
                    boxShadow: `0 25px 60px ${hexToRgba(PRIMARY_COLOR, 0.7)}`,
                  },
                }}
              >
                Visit Press Center
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  background: `linear-gradient(135deg, ${hexToRgba(PRIMARY_DARK, 0.08)} 0%, ${hexToRgba(PRIMARY_COLOR, 0.05)} 100%)`,
                  backdropFilter: 'blur(20px)',
                  border: `2px solid ${hexToRgba(PRIMARY_DARK, 0.2)}`,
                  borderRadius: 5,
                  p: 6,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.5s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    borderColor: `${hexToRgba(PRIMARY_DARK, 0.6)}`,
                    boxShadow: `0 25px 70px ${hexToRgba(PRIMARY_DARK, 0.3)}`,
                  },
                }}
              >
                <Stack spacing={3}>
                  {['Press Releases', 'Media Kit', 'Contact Press Team'].map((item, idx) => (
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
                          background: `linear-gradient(135deg, ${PRIMARY_DARK} 0%, ${PRIMARY_COLOR} 100%)`,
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
                          color: 'white',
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

      {/* CTA Section - Bold & Eye-Catching */}
      <Box 
        sx={{ 
          py: { xs: 12, sm: 16 },
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #161616ff 0%, #414141ff 100%)',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 30% 40%, ${hexToRgba(PRIMARY_COLOR, 0.3)} 0%, transparent 60%),
              radial-gradient(circle at 70% 60%, ${hexToRgba(PRIMARY_LIGHT, 0.25)} 0%, transparent 60%)
            `,
            animation: 'breathe 8s ease-in-out infinite',
          },
          '@keyframes breathe': {
            '0%, 100%': { opacity: 0.8, transform: 'scale(1)' },
            '50%': { opacity: 1, transform: 'scale(1.1)' },
          },
        }}
      >
        <Container maxWidth='lg' sx={{ position: 'relative', zIndex: 1 }}>
          <Box
            sx={{
              background: `linear-gradient(135deg, ${hexToRgba(PRIMARY_COLOR, 0.15)} 0%, ${hexToRgba(PRIMARY_DARK, 0.1)} 100%)`,
              backdropFilter: 'blur(30px)',
              border: `2px solid ${hexToRgba(PRIMARY_COLOR, 0.3)}`,
              borderRadius: 6,
              p: { xs: 6, sm: 10 },
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: `0 40px 100px ${hexToRgba(PRIMARY_COLOR, 0.4)}`,
              '&::before': {
                content: '""',
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                width: '200%',
                height: '200%',
                background: 'conic-gradient(from 0deg, transparent, rgba(255,255,255,0.05), transparent 30%)',
                animation: 'rotateBg 15s linear infinite',
              },
              '@keyframes rotateBg': {
                '0%': { transform: 'rotate(0deg)' },
                '100%': { transform: 'rotate(360deg)' },
              },
            }}
          >
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Typography
                variant='h2'
                sx={{
                  fontSize: { xs: '2.5rem', sm: '4.5rem', lg: '5.5rem' },
                  fontWeight: 900,
                  mb: 4,
                  background: `linear-gradient(135deg, #ffffff 0%, ${PRIMARY_LIGHT} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: `0 0 80px ${hexToRgba(PRIMARY_COLOR, 0.5)}`,
                  lineHeight: 1.1,
                }}
              >
                Ready to Start?
              </Typography>
              
              <Typography
                variant='h5'
                sx={{
                  fontSize: { xs: '1.15rem', sm: '1.4rem' },
                  mb: 6,
                  color: 'rgba(255, 255, 255, 0.85)',
                  lineHeight: 1.9,
                  maxWidth: '800px',
                  margin: '0 auto 48px',
                }}
              >
                Whether you&apos;re looking to hire top talent or find your dream
                job, we&apos;re here to help you succeed.
              </Typography>
              
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={3}
                justifyContent='center'
              >
                <Box
                  component='a'
                  href='/for-recruiter'
                  sx={{
                    background: `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_DARK} 100%)`,
                    color: 'white',
                    px: 6,
                    py: 3,
                    borderRadius: 50,
                    fontWeight: 800,
                    fontSize: '1.15rem',
                    textDecoration: 'none',
                    display: 'inline-block',
                    boxShadow: `0 20px 50px ${hexToRgba(PRIMARY_COLOR, 0.5)}`,
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    border: `2px solid ${hexToRgba(PRIMARY_COLOR, 0.4)}`,
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: '-100%',
                      width: '100%',
                      height: '100%',
                      background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)`,
                      transition: 'left 0.6s',
                    },
                    '&:hover': {
                      transform: 'translateY(-8px) scale(1.05)',
                      boxShadow: `0 30px 70px ${hexToRgba(PRIMARY_COLOR, 0.7)}`,
                      '&::before': {
                        left: '100%',
                      },
                    },
                  }}
                >
                  For Recruiters
                </Box>
                <Box
                  component='a'
                  href='/for-talent'
                  sx={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    color: 'white',
                    px: 6,
                    py: 3,
                    borderRadius: 50,
                    fontWeight: 800,
                    fontSize: '1.15rem',
                    textDecoration: 'none',
                    display: 'inline-block',
                    border: `3px solid ${hexToRgba(PRIMARY_LIGHT, 0.6)}`,
                    boxShadow: `0 20px 50px ${hexToRgba(PRIMARY_LIGHT, 0.3)}`,
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '0%',
                      height: '100%',
                      background: 'white',
                      transition: 'width 0.4s',
                    },
                    '&:hover': {
                      borderColor: 'white',
                      transform: 'translateY(-8px) scale(1.05)',
                      boxShadow: `0 30px 70px rgba(255,255,255,0.4)`,
                      '&::before': {
                        width: '100%',
                      },
                      '& span': {
                        color: PRIMARY_COLOR,
                      },
                    },
                  }}
                >
                  <Box component="span" sx={{ position: 'relative', zIndex: 1, transition: 'color 0.4s' }}>
                    For Talents
                  </Box>
                </Box>
              </Stack>
            </Box>
          </Box>
        </Container>
      </Box>

      <Footer />
      <ChatWindow autoOpen={false} />
    </Box>
  );
}
