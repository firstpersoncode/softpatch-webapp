import ChatWindow from '@/components/publicPages/home/ChatWindow';
import Footer from '@/components/publicPages/home/Footer';
import HelpCenterSection from '@/components/publicPages/home/HelpCenterSection';
import WhyChooseUsSection from '@/components/publicPages/home/WhyChooseUsSection';
import AntiCheatingSection from '@/components/recruiter/landing/AntiCheatingSection';
import AutomatedHiringSection from '@/components/recruiter/landing/AutomatedHiringSection';
import HeroSection from '@/components/recruiter/landing/HeroSection';
import RatingSection from '@/components/recruiter/landing/RatingSection';
import { Box } from '@mui/material';

export async function generateMetadata(_, parent) {
  const previousImages = (await parent).openGraph?.images || [];
  return {
    title: 'Recruiter Platform - Job Openings & Hiring Solutions',
    description: 'Discover top talent with our Recruiter Platform. Post job openings, manage candidates, automate and streamline your hiring process with our intelligent and advanced tools.',
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/for-recruiter`,
    openGraph: {
      images: [
        process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
        ...previousImages,
      ],
    },
  };
}

export default function RecruiterPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
      {/* Hero Section */}
      <HeroSection />

      {/* Automated Hiring Section */}
      <AutomatedHiringSection />

      {/* Anti-Cheating Section */}
      <AntiCheatingSection />

      {/* Rating Section */}
      <RatingSection />

      {/* Why Choose Us Section */}
      <WhyChooseUsSection recruiterActionHref='/recruiter/home' />

      <HelpCenterSection />

      {/* Footer */}
      <Footer />

      <ChatWindow autoOpen={false} />
    </Box>
  );
}
