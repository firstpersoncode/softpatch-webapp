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
import { APP_NAME } from '@/utils/constants';
import HeaderMenu from '@/components/HeaderMenu';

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
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/about`,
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
                  { label: 'About Us', href: '/about' },
                  { label: 'Careers', href: '/careers' },
                  { label: 'Press', href: '/press' },
                  { label: 'Partners', href: '/partners' },
                ]}
              />
            }
          />
        </Container>
      </Box>

      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'white',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth='md'>
          <Typography
            variant='h2'
            sx={{
              fontSize: { xs: '2rem', md: '3.5rem' },
              fontWeight: 700,
              mb: 3,
            }}
          >
            About {APP_NAME}
          </Typography>
          <Typography
            variant='h5'
            sx={{
              fontSize: { xs: '1.125rem', md: '1.5rem' },
              color: 'text.secondary',
              lineHeight: 1.6,
              fontWeight: 400,
            }}
          >
            We&apos;re on a mission to connect exceptional talent with
            incredible opportunities, making hiring smarter, faster, and more
            human.
          </Typography>
        </Container>
      </Box>

      {/* Stats Section */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: 'white' }}>
        <Container maxWidth='lg'>
          <Grid container spacing={4}>
            {stats.map((stat, index) => (
              <Grid size={{ xs: 6, sm: 3 }} key={index}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography
                    variant='h3'
                    sx={{
                      fontSize: { xs: '2rem', md: '3rem' },
                      fontWeight: 700,
                      color: 'primary.main',
                      mb: 1,
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography
                    variant='body1'
                    sx={{ color: 'text.secondary', fontWeight: 500 }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Mission & Vision */}
      <Box sx={{ py: { xs: 8, md: 10 } }}>
        <Container maxWidth='lg'>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Card
                sx={{
                  height: '100%',
                  boxShadow: 'none',
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'white',
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Box
                    sx={{
                      color: 'primary.main',
                      mb: 3,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                    }}
                  >
                    <RocketIcon sx={{ fontSize: 48 }} />
                    <Typography variant='h4' sx={{ fontWeight: 700 }}>
                      Our Mission
                    </Typography>
                  </Box>
                  <Typography
                    variant='body1'
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.8,
                      fontSize: '1.125rem',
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
            <Grid size={{ xs: 12, md: 6 }}>
              <Card
                sx={{
                  height: '100%',
                  boxShadow: 'none',
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'white',
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Box
                    sx={{
                      color: 'primary.main',
                      mb: 3,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                    }}
                  >
                    <VisionIcon sx={{ fontSize: 48 }} />
                    <Typography variant='h4' sx={{ fontWeight: 700 }}>
                      Our Vision
                    </Typography>
                  </Box>
                  <Typography
                    variant='body1'
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.8,
                      fontSize: '1.125rem',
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

      {/* Values Section */}
      <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: 'white' }}>
        <Container maxWidth='lg'>
          <Typography
            variant='h3'
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 700,
              textAlign: 'center',
              mb: 6,
            }}
          >
            Our Values
          </Typography>
          <Grid container spacing={4}>
            {values.map((value, index) => (
              <Grid size={{ xs: 12, sm: 6 }} key={index}>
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
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ color: 'primary.main', mb: 2 }}>
                      {value.icon}
                    </Box>
                    <Typography variant='h5' sx={{ fontWeight: 600, mb: 2 }}>
                      {value.title}
                    </Typography>
                    <Typography
                      variant='body1'
                      sx={{ color: 'text.secondary', lineHeight: 1.7 }}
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

      {/* Our Story / Timeline */}
      <Box sx={{ py: { xs: 8, md: 10 } }}>
        <Container maxWidth='lg'>
          <Typography
            variant='h3'
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 700,
              textAlign: 'center',
              mb: 2,
            }}
          >
            Our Journey
          </Typography>
          <Typography
            variant='body1'
            sx={{
              textAlign: 'center',
              color: 'text.secondary',
              mb: 6,
              maxWidth: 700,
              mx: 'auto',
            }}
          >
            From a small startup to a global platform, here&apos;s how
            we&apos;ve grown and evolved over the years.
          </Typography>
          <Stack spacing={4}>
            {timeline.map((item, index) => (
              <Box
                key={index}
                sx={{
                  bgcolor: 'white',
                  p: 4,
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: 'divider',
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: 4,
                    bgcolor: 'primary.main',
                    borderRadius: '4px 0 0 4px',
                  },
                }}
              >
                <Grid container spacing={3} alignItems='center'>
                  <Grid size={{ xs: 12, sm: 2 }}>
                    <Typography
                      variant='h4'
                      sx={{
                        fontWeight: 700,
                        color: 'primary.main',
                        fontSize: { xs: '1.5rem', sm: '2rem' },
                      }}
                    >
                      {item.year}
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 10 }}>
                    <Typography variant='h5' sx={{ fontWeight: 600, mb: 1 }}>
                      {item.title}
                    </Typography>
                    <Typography
                      variant='body1'
                      sx={{ color: 'text.secondary', lineHeight: 1.7 }}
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

      {/* Team Section */}
      <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: 'white' }}>
        <Container maxWidth='lg'>
          <Typography
            variant='h3'
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 700,
              textAlign: 'center',
              mb: 2,
            }}
          >
            Meet Our Team
          </Typography>
          <Typography
            variant='body1'
            sx={{
              textAlign: 'center',
              color: 'text.secondary',
              mb: 6,
              maxWidth: 700,
              mx: 'auto',
            }}
          >
            Led by a team of experienced professionals passionate about
            transforming the way people work and hire.
          </Typography>
          <Grid container spacing={4}>
            {team.map((member, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    boxShadow: 'none',
                    border: '1px solid',
                    borderColor: 'divider',
                    textAlign: 'center',
                    transition: 'all 0.3s',
                    '&:hover': {
                      boxShadow: 4,
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Avatar
                      sx={{
                        width: 120,
                        height: 120,
                        mx: 'auto',
                        mb: 2,
                        bgcolor: 'primary.main',
                        fontSize: '3rem',
                      }}
                    >
                      {member.name.charAt(0)}
                    </Avatar>
                    <Typography variant='h6' sx={{ fontWeight: 600, mb: 0.5 }}>
                      {member.name}
                    </Typography>
                    <Typography
                      variant='body2'
                      sx={{ color: 'primary.main', fontWeight: 500, mb: 2 }}
                    >
                      {member.role}
                    </Typography>
                    <Typography
                      variant='body2'
                      sx={{ color: 'text.secondary', lineHeight: 1.6 }}
                    >
                      {member.bio}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: { xs: 8, md: 10 } }}>
        <Container maxWidth='md'>
          <Box
            sx={{
              bgcolor: 'primary.main',
              color: 'white',
              borderRadius: 3,
              p: { xs: 4, md: 6 },
              textAlign: 'center',
            }}
          >
            <Typography
              variant='h3'
              sx={{
                fontSize: { xs: '1.75rem', md: '2.5rem' },
                fontWeight: 700,
                mb: 2,
              }}
            >
              Join Us on Our Journey
            </Typography>
            <Typography
              variant='body1'
              sx={{
                fontSize: { xs: '1rem', md: '1.125rem' },
                mb: 4,
                opacity: 0.95,
              }}
            >
              Whether you&apos;re looking to hire top talent or find your dream
              job, we&apos;re here to help you succeed.
            </Typography>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              justifyContent='center'
            >
              <Box
                component='a'
                href='/recruiter'
                sx={{
                  bgcolor: 'white',
                  color: 'primary.main',
                  px: 4,
                  py: 1.5,
                  borderRadius: 1,
                  fontWeight: 600,
                  textDecoration: 'none',
                  display: 'inline-block',
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: 4,
                  },
                }}
              >
                For Recruiters
              </Box>
              <Box
                component='a'
                href='/talent'
                sx={{
                  bgcolor: 'transparent',
                  color: 'white',
                  px: 4,
                  py: 1.5,
                  borderRadius: 1,
                  fontWeight: 600,
                  textDecoration: 'none',
                  display: 'inline-block',
                  border: '2px solid white',
                  transition: 'all 0.3s',
                  '&:hover': {
                    bgcolor: 'white',
                    color: 'primary.main',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                For Talents
              </Box>
            </Stack>
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
