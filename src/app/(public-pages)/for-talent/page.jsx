import Footer from '@/app/components/home/Footer';
import WhyChooseUsSection from '@/app/components/home/WhyChooseUsSection';
import HeroSection from './components/HeroSection';
import AssessmentSection from './components/AssessmentSection';
import JobSeekerBenefitsSection from './components/JobSeekerBenefitsSection';
import ProfileMatchingSection from './components/ProfileMatchingSection';
import { Box } from '@mui/material';
import ChatWindow from '@/app/components/home/ChatWindow';
import HelpCenterSection from '@/app/components/home/HelpCenterSection';

export async function generateMetadata(_, parent) {
  const previousImages = (await parent).openGraph?.images || [];
  return {
    title: 'Talent Platform - Job Opportunities & Career Growth',
    description: 'Explore exciting job opportunities and advance your career with our Talent Platform. Connect with top employers, showcase your skills, and find the perfect job match.',
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/for-talent`,
    openGraph: {
      images: [
        process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
        ...previousImages,
      ],
    },
  };
}

export default function TalentPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
      {/* Hero Section */}
      <HeroSection />

      {/* Job Seeker Benefits Section */}
      <JobSeekerBenefitsSection />

      {/* Profile Matching Section */}
      <ProfileMatchingSection />

      {/* Assessment Section */}
      <AssessmentSection />

      {/* Why Choose Us Section */}
      <WhyChooseUsSection talentActionHref='/openings' />

      <HelpCenterSection />

      {/* Footer */}
      <Footer />

      <ChatWindow autoOpen={false} />
    </Box>
  );
}
