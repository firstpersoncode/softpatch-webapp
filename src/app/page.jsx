'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  Rating,
  IconButton,
  useTheme,
  useMediaQuery,
  Stack,
} from '@mui/material';
import {
  WorkOutline,
  BusinessOutlined,
  StarRate,
  Security,
  TrendingUp,
  Groups,
  Business,
  CheckCircle,
  Speed,
  Assessment,
  VerifiedUser,
  AutoAwesome,
  Timeline,
  AccountTree,
  Schedule,
  SmartToy,
  Code,
  BugReport,
  Psychology,
  Engineering,
  Business as BusinessIcon,
  MailOutline,
  Twitter,
  Instagram,
  Facebook,
} from '@mui/icons-material';
import { useState, useEffect } from 'react';
import Logo from '@/components/Logo';
import Link from 'next/link';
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

export default function Home() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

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