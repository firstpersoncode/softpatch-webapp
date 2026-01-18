import { Box, Container } from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  AccessTime as AccessTimeIcon,
  Business as BusinessIcon,
  Groups as GroupsIcon,
  Speed as SpeedIcon,
  AttachMoney as MoneyIcon,
} from '@mui/icons-material';
import Header from '@/components/Header';
import { APP_NAME } from '@/utils/constants';
import WhyChooseUsSection from '@/components/publicPages/home/WhyChooseUsSection';
import Footer from '@/components/publicPages/home/Footer';
import CaseStudiesClient from '@/components/publicPages/case-studies/CaseStudiesClient';
import HeaderMenu from '@/components/HeaderMenu';
import ChatWindow from '@/components/publicPages/home/ChatWindow';
import HelpCenterSection from '@/components/publicPages/home/HelpCenterSection';

const caseStudies = [
  {
    id: 1,
    title: 'TechCorp Reduces Hiring Time by 60%',
    company: 'TechCorp Solutions',
    industry: 'Technology',
    image: '/case-studies/techcorp.jpg',
    excerpt: `Learn how TechCorp streamlined their hiring process and filled 50+ positions in just 3 months using ${APP_NAME}.`,
    challenge:
      'TechCorp was struggling with a lengthy hiring process that took an average of 90 days to fill technical positions. They needed to scale their engineering team rapidly while maintaining quality standards.',
    solution: `By implementing ${APP_NAME}'s automated screening and assessment tools, TechCorp created custom technical evaluations that filtered candidates efficiently. The platform's talent matching algorithm connected them with pre-vetted professionals.`,
    results: [
      { metric: 'Hiring Time Reduced', value: '60%', icon: <AccessTimeIcon /> },
      { metric: 'Positions Filled', value: '50+', icon: <GroupsIcon /> },
      { metric: 'Cost Savings', value: '$120K', icon: <MoneyIcon /> },
    ],
    testimonial: {
      quote: `${APP_NAME} transformed our hiring process. We went from 90 days to fill a position to just 35 days, and the quality of candidates has been exceptional.`,
      author: 'Sarah Johnson',
      role: 'Head of Talent Acquisition',
      avatar: '/avatars/sarah.jpg',
    },
    tags: ['Recruitment', 'Tech Hiring', 'Automation'],
  },
  {
    id: 2,
    title: 'StartupHub Scales Team from 10 to 100',
    company: 'StartupHub',
    industry: 'Startup Accelerator',
    image: '/case-studies/startuphub.jpg',
    excerpt: `Discover how a fast-growing startup accelerator built diverse teams across multiple companies using ${APP_NAME}.`,
    challenge:
      'StartupHub needed to help 15 portfolio companies hire quickly while ensuring cultural fit and technical competency. Traditional recruitment agencies were too expensive and slow.',
    solution: `Using ${APP_NAME}'s multi-company management features, StartupHub created a centralized talent pool. They leveraged custom assessments and collaborative hiring tools to match candidates with the right startups.`,
    results: [
      { metric: 'Team Growth', value: '10x', icon: <TrendingUpIcon /> },
      { metric: 'Companies Served', value: '15', icon: <BusinessIcon /> },
      { metric: 'Time to Hire', value: '21 days', icon: <SpeedIcon /> },
    ],
    testimonial: {
      quote: `Managing recruitment for 15 startups seemed impossible until we found ${APP_NAME}. The platform made it seamless to match talent with the right company culture.`,
      author: 'Michael Chen',
      role: 'Managing Director',
      avatar: '/avatars/michael.jpg',
    },
    tags: ['Scaling', 'Startups', 'Multi-Company'],
  },
  {
    id: 3,
    title: 'GlobalFinance Builds Remote-First Engineering Team',
    company: 'GlobalFinance Corp',
    industry: 'Financial Services',
    image: '/case-studies/globalfinance.jpg',
    excerpt:
      'See how a financial services company built a world-class remote engineering team across 12 countries.',
    challenge:
      'GlobalFinance wanted to transition to a remote-first model and hire top engineering talent globally. They needed a solution that could handle timezone differences, various currencies, and international compliance.',
    solution: `${APP_NAME}'s global talent network and timezone-aware features enabled GlobalFinance to post openings visible to candidates worldwide. The platform's assessment tools worked asynchronously, allowing candidates to complete evaluations at their convenience.`,
    results: [
      { metric: 'Countries Reached', value: '12', icon: <BusinessIcon /> },
      { metric: 'Engineers Hired', value: '35', icon: <GroupsIcon /> },
      { metric: 'Diversity Increase', value: '85%', icon: <TrendingUpIcon /> },
    ],
    testimonial: {
      quote: `${APP_NAME} gave us access to global talent we never would have found otherwise. Our remote team is now our biggest competitive advantage.`,
      author: 'David Martinez',
      role: 'VP of Engineering',
      avatar: '/avatars/david.jpg',
    },
    tags: ['Remote Work', 'Global Hiring', 'Engineering'],
  },
  {
    id: 4,
    title: 'HealthTech Solutions Improves Candidate Quality by 75%',
    company: 'HealthTech Solutions',
    industry: 'Healthcare Technology',
    image: '/case-studies/healthtech.jpg',
    excerpt:
      'Find out how a healthcare technology company reduced mis-hires and improved candidate quality with data-driven assessments.',
    challenge:
      'HealthTech was experiencing a 40% mis-hire rate due to inadequate candidate screening. They needed better tools to assess both technical skills and healthcare domain knowledge.',
    solution: `Using ${APP_NAME}'s custom assessment builder, HealthTech created industry-specific evaluations combining technical coding challenges with healthcare compliance scenarios. The platform's analytics helped them identify top performers.`,
    results: [
      { metric: 'Quality Improvement', value: '75%', icon: <TrendingUpIcon /> },
      { metric: 'Mis-hire Rate', value: '-40%', icon: <SpeedIcon /> },
      { metric: 'Retention Rate', value: '95%', icon: <GroupsIcon /> },
    ],
    testimonial: {
      quote:
        'The custom assessments were a game-changer. We can now evaluate candidates on the exact skills we need, resulting in much better hires.',
      author: 'Dr. Emily Watson',
      role: 'Chief People Officer',
      avatar: '/avatars/emily.jpg',
    },
    tags: ['Healthcare', 'Quality Hiring', 'Assessments'],
  },
];

const allTags = [...new Set(caseStudies.flatMap((study) => study.tags))];

export async function generateMetadata(_, parent) {
  const previousImages = (await parent).openGraph?.images || [];
  return {
    title: 'Case Studies - Success Stories from ' + APP_NAME,
    description: 'Explore how companies worldwide have leveraged ' + APP_NAME + ' to transform their hiring processes and achieve remarkable results.',
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/resources/case-studies`,
    openGraph: {
      images: [
        process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
        ...previousImages,
      ],
    },
  };
}

export default function CaseStudiesPage() {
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
                  { label: 'Help', href: '/resources' },
                  { label: 'Blog', href: '/resources/blog' },
                  { label: 'Case Studies', href: '/resources/case-studies' },
                ]}
              />
            }
          />
        </Container>
      </Box>

      <CaseStudiesClient caseStudies={caseStudies} allTags={allTags} />
      <HelpCenterSection />
      <Footer />
      <ChatWindow autoOpen={false} />
    </Box>
  );
}
