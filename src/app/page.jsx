'use client';

import {
  Box,
} from '@mui/material';
import { useEffect } from 'react';
import HeroSection from '@/components/home/HeroSection';
import RatingSection from '@/components/home/RatingSection';
import AntiCheatingSection from '@/components/home/AntiCheatingSection';
import StatsSection from '@/components/home/StatsSection';
import PartnersSection from '@/components/home/PartnersSection';
import DualPlatformSection from '@/components/home/DualPlatformSection';
import AutomatedHiringSection from '@/components/home/AutomatedHiringSection';
import JobSeekerBenefitsSection from '@/components/home/JobSeekerBenefitsSection';
import ProfileMatchingSection from '@/components/home/ProfileMatchingSection';
import AssessmentSection from '@/components/home/AssessmentSection';
import ReviewsSection from '@/components/home/ReviewsSection';
import WhyChooseUsSection from '@/components/home/WhyChooseUsSection';
import Footer from '@/components/home/Footer';
import { useGlobalProvider } from '@/providers/GlobalProvider';

export default function Home() {
  const {
    session: { createCheckSession },
  } = useGlobalProvider();

  useEffect(() => {
    const checkSession = createCheckSession({
      isPublic: true,
      closable: true,
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
      {/* Hero Section */}
      <HeroSection />

      {/* Rating Section */}
      <RatingSection />

      {/* Anti-Cheating Section */}
      <AntiCheatingSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Partners Section */}
      <PartnersSection />

      {/* Dual User Platform Section */}
      <DualPlatformSection />

      {/* Automated Hiring Section */}
      <AutomatedHiringSection />

      {/* Job Seeker Benefits Section */}
      <JobSeekerBenefitsSection />

      {/* Profile Matching Section */}
      <ProfileMatchingSection />

      {/* Assessment Section */}
      <AssessmentSection />

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Why Choose Us Section */}
      <WhyChooseUsSection />

      {/* Footer */}
      <Footer />
    </Box>
  );
}
