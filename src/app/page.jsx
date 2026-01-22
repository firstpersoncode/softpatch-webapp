import { Box } from '@mui/material';
import HeroSection from '@/app/components/home/HeroSection';
import StatsSection from '@/app/components/home/StatsSection';
import PartnersSection from '@/app/components/home/PartnersSection';
import ReviewsSection from '@/app/components/home/ReviewsSection';
import WhyChooseUsSection from '@/app/components/home/WhyChooseUsSection';
import Footer from '@/app/components/home/Footer';
import WhoWeAre from '@/app/components/home/WhoWeAre';
import HelpCenterSection from '@/app/components/home/HelpCenterSection';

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
