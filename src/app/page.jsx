import { Box } from '@mui/material';
import HeroSection from '@/components/publicPages/home/HeroSection';
import StatsSection from '@/components/publicPages/home/StatsSection';
import PartnersSection from '@/components/publicPages/home/PartnersSection';
// import DualPlatformSection from '@/components/publicPages/home/DualPlatformSection';
import ReviewsSection from '@/components/publicPages/home/ReviewsSection';
import WhyChooseUsSection from '@/components/publicPages/home/WhyChooseUsSection';
import Footer from '@/components/publicPages/home/Footer';
import WhoWeAre from '@/components/publicPages/home/WhoWeAre';
import HelpCenterSection from '@/components/publicPages/home/HelpCenterSection';

export default function Home() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
      {/* Hero Section */}
      <HeroSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Dual User Platform Section */}
      {/* <DualPlatformSection /> */}

      <WhoWeAre />

      {/* Partners Section */}
      <PartnersSection />

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Why Choose Us Section */}
      <WhyChooseUsSection />

      {/* Help Center Section */}
      <HelpCenterSection />

      {/* Footer */}
      <Footer />
    </Box>
  );
}
