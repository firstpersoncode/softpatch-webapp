import ChatWindow from '@/app/components/home/ChatWindow';
import Footer from '@/app/components/home/Footer';
import HelpCenterSection from '@/app/components/home/HelpCenterSection';
import WhyChooseUsSection from '@/app/components/home/WhyChooseUsSection';
import AntiCheatingSection from './components/AntiCheatingSection';
import AutomatedHiringSection from './components/AutomatedHiringSection';
import HeroSection from './components/HeroSection';
import RatingSection from './components/RatingSection';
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
