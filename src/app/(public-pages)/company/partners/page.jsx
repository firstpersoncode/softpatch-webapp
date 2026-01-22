import { Box, Container } from '@mui/material';
import Header from '@/app/components/Header';
import Footer from '@/app/components/home/Footer';
import HeroSection from './components/HeroSection';
import PartnerBenefits from './components/PartnerBenefits';
import PartnerTypes from './components/PartnerTypes';
import FeaturedPartners from './components/FeaturedPartners';
import PartnerApplicationForm from './components/PartnerApplicationForm';
import HeaderMenu from '@/app/components/HeaderMenu';
import { APP_NAME } from '@/app/utils/constants';
import ChatWindow from '@/app/components/home/ChatWindow';
import HelpCenterSection from '@/app/components/home/HelpCenterSection';

export async function generateMetadata(_, parent) {
  const previousImages = (await parent).openGraph?.images || [];
  return {
    title: 'Partners - Partnership Opportunities with ' + APP_NAME,
    description: 'Explore partnership opportunities with ' + APP_NAME + ' to enhance your offerings and reach a wider audience.',
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/company/partners`,
    openGraph: {
      images: [
        process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
        ...previousImages,
      ],
    },
  };
}

export default function PartnersPage() {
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
      <FeaturedPartners />
      <PartnerBenefits />
      <PartnerTypes />
      <PartnerApplicationForm />
      <HelpCenterSection />
      <Footer />
      <ChatWindow autoOpen={false} />
    </Box>
  );
}
