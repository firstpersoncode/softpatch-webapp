import { Box, Container, Grid, Stack } from '@mui/material';
import Header from '@/components/Header';
import Footer from '@/components/publicPages/home/Footer';
import HeroSection from '@/components/publicPages/press/HeroSection';
import PressReleaseCard from '@/components/publicPages/press/PressReleaseCard';
import MediaCoverage from '@/components/publicPages/press/MediaCoverage';
import PressKit from '@/components/publicPages/press/PressKit';
import ContactSection from '@/components/publicPages/press/ContactSection';
import { APP_NAME } from '@/utils/constants';
import HeaderMenu from '@/components/HeaderMenu';
import ChatWindow from '@/components/publicPages/home/ChatWindow';
import HelpCenterSection from '@/components/publicPages/home/HelpCenterSection';

const pressReleases = [
  {
    id: 1,
    category: 'Funding',
    title: `${APP_NAME} Raises $20M Series A to Accelerate Global Expansion`,
    excerpt:
      'Leading venture capital firms invest in our mission to revolutionize talent acquisition with AI-powered matching and seamless recruitment tools.',
    date: '2025-11-15',
  },
  {
    id: 2,
    category: 'Product',
    title:
      'Introducing AI-Powered Talent Matching: Find the Perfect Candidate Faster',
    excerpt:
      'Our new machine learning algorithm analyzes thousands of data points to match companies with ideal candidates, reducing time-to-hire by 60%.',
    date: '2025-10-28',
  },
  {
    id: 3,
    category: 'Partnership',
    title: `${APP_NAME} Partners with Leading Tech Companies for Diversity Hiring Initiative`,
    excerpt:
      'Major tech companies join forces with our platform to increase diversity in hiring through blind recruitment and bias-reduction tools.',
    date: '2025-10-10',
  },
  {
    id: 4,
    category: 'Milestone',
    title: '10,000+ Companies Now Use Our Platform to Build Better Teams',
    excerpt:
      'We celebrate a major milestone as more companies worldwide trust our platform for their talent acquisition needs, from startups to Fortune 500s.',
    date: '2025-09-20',
  },
  {
    id: 5,
    category: 'Award',
    title: `${APP_NAME} Named Best HR Tech Platform by Industry Leaders`,
    excerpt:
      'Recognized for innovation in recruitment technology and exceptional user experience, winning multiple awards at the 2025 HR Tech Summit.',
    date: '2025-08-15',
  },
  {
    id: 6,
    category: 'Product',
    title: 'New Remote Work Features Help Companies Build Distributed Teams',
    excerpt:
      'Latest update includes timezone management, async assessments, and global compliance tools to support the growing remote workforce.',
    date: '2025-07-22',
  },
];

export async function generateMetadata(_, parent) {
  const previousImages = (await parent).openGraph?.images || [];
  return {
    title: 'Press - News and Media for ' + APP_NAME,
    description:
      'Latest press releases, media coverage, and resources for ' +
      APP_NAME +
      '.',
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/company/press`,
    openGraph: {
      images: [
        process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
        ...previousImages,
      ],
    },
  };
}

export default function PressPage() {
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

      <HeroSection />

      {/* Press Releases */}
      <Box sx={{ py: { xs: 8, md: 10 } }}>
        <Container maxWidth='lg'>
          <Grid container spacing={3}>
            {pressReleases.map((release) => (
              <Grid size={{ xs: 12, md: 6 }} key={release.id}>
                <PressReleaseCard release={release} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <MediaCoverage />
      <PressKit />
      <ContactSection />
      <HelpCenterSection />
      <Footer />
      <ChatWindow autoOpen={false} />
    </Box>
  );
}
