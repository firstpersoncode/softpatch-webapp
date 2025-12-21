import { Box } from '@mui/material';
import HeroSection from '@/components/home/HeroSection';
import StatsSection from '@/components/home/StatsSection';
import PartnersSection from '@/components/home/PartnersSection';
// import DualPlatformSection from '@/components/home/DualPlatformSection';
import ReviewsSection from '@/components/home/ReviewsSection';
import WhyChooseUsSection from '@/components/home/WhyChooseUsSection';
import Footer from '@/components/home/Footer';
import WhoWeAre from '@/components/home/WhoWeAre';
import HelpCenterSection from '@/components/home/HelpCenterSection';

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
