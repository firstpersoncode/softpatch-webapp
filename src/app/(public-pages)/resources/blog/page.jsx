import { Box, Container } from '@mui/material';
import {
  TrendingUp as TrendingIcon,
  Code as CodeIcon,
  Business as BusinessIcon,
  Psychology as PsychologyIcon,
  Lightbulb as LightbulbIcon,
} from '@mui/icons-material';
import Header from '@/components/Header';
import Footer from '@/components/publicPages/home/Footer';
import BlogHero from '@/components/publicPages/blog/BlogHero';
import BlogClient from '@/components/publicPages/blog/BlogClient';
import HeaderMenu from '@/components/HeaderMenu';
import { APP_NAME } from '@/utils/constants';
import ChatWindow from '@/components/publicPages/home/ChatWindow';
import HelpCenterSection from '@/components/publicPages/home/HelpCenterSection';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of Remote Hiring: Trends for 2026',
    excerpt:
      'Explore the latest trends shaping remote hiring and how companies are adapting to a distributed workforce.',
    category: 'Trends',
    author: {
      name: 'Alexandra Reed',
      avatar: '/avatars/alexandra.jpg',
    },
    date: '2025-11-28',
    readTime: '8 min read',
    image: '/blog/remote-hiring.jpg',
    featured: true,
    tags: ['Remote Work', 'Hiring Trends', 'Future of Work'],
  },
  {
    id: 2,
    title: 'Building Effective Technical Assessments',
    excerpt:
      'Learn how to create technical assessments that accurately evaluate candidate skills while providing a great experience.',
    category: 'Best Practices',
    author: {
      name: 'Michael Torres',
      avatar: '/avatars/michael.jpg',
    },
    date: '2025-11-25',
    readTime: '6 min read',
    image: '/blog/technical-assessment.jpg',
    featured: false,
    tags: ['Assessments', 'Technical Hiring', 'Best Practices'],
  },
  {
    id: 3,
    title: 'How AI is Transforming Talent Acquisition',
    excerpt:
      'Discover how artificial intelligence is revolutionizing the way companies find, evaluate, and hire top talent.',
    category: 'Technology',
    author: {
      name: 'Dr. Sarah Kim',
      avatar: '/avatars/sarah.jpg',
    },
    date: '2025-11-22',
    readTime: '10 min read',
    image: '/blog/ai-recruiting.jpg',
    featured: true,
    tags: ['AI', 'Technology', 'Innovation'],
  },
  {
    id: 4,
    title: 'Reducing Bias in Your Hiring Process',
    excerpt:
      'Practical strategies to identify and eliminate unconscious bias throughout your recruitment pipeline.',
    category: 'Diversity & Inclusion',
    author: {
      name: 'James Patterson',
      avatar: '/avatars/james.jpg',
    },
    date: '2025-11-20',
    readTime: '7 min read',
    image: '/blog/diversity-hiring.jpg',
    featured: false,
    tags: ['Diversity', 'Inclusion', 'Best Practices'],
  },
  {
    id: 5,
    title: 'The Art of Writing Job Descriptions That Attract Top Talent',
    excerpt:
      'Master the craft of writing compelling job descriptions that resonate with high-quality candidates.',
    category: 'Best Practices',
    author: {
      name: 'Emily Chen',
      avatar: '/avatars/emily.jpg',
    },
    date: '2025-11-18',
    readTime: '5 min read',
    image: '/blog/job-descriptions.jpg',
    featured: false,
    tags: ['Job Postings', 'Copywriting', 'Recruitment'],
  },
  {
    id: 6,
    title: 'Scaling Your Startup: Hiring Your First 10 Engineers',
    excerpt:
      'A comprehensive guide for startups on building their initial engineering team efficiently and effectively.',
    category: 'Startups',
    author: {
      name: 'David Kumar',
      avatar: '/avatars/david.jpg',
    },
    date: '2025-11-15',
    readTime: '12 min read',
    image: '/blog/startup-hiring.jpg',
    featured: false,
    tags: ['Startups', 'Engineering', 'Scaling'],
  },
  {
    id: 7,
    title: 'Candidate Experience: Why It Matters More Than Ever',
    excerpt:
      'Understanding the impact of candidate experience on your employer brand and how to improve it.',
    category: 'Best Practices',
    author: {
      name: 'Rachel Morrison',
      avatar: '/avatars/rachel.jpg',
    },
    date: '2025-11-12',
    readTime: '6 min read',
    image: '/blog/candidate-experience.jpg',
    featured: false,
    tags: ['Candidate Experience', 'Employer Branding', 'Culture'],
  },
  {
    id: 8,
    title: 'Data-Driven Recruiting: Metrics That Actually Matter',
    excerpt:
      'Move beyond vanity metrics and focus on the KPIs that truly impact your hiring success.',
    category: 'Analytics',
    author: {
      name: 'Marcus Johnson',
      avatar: '/avatars/marcus.jpg',
    },
    date: '2025-11-10',
    readTime: '9 min read',
    image: '/blog/recruiting-metrics.jpg',
    featured: true,
    tags: ['Analytics', 'Metrics', 'Data'],
  },
];

const categories = [
  { name: 'Trends', icon: <TrendingIcon /> },
  { name: 'Best Practices', icon: <LightbulbIcon /> },
  { name: 'Technology', icon: <CodeIcon /> },
  { name: 'Diversity & Inclusion', icon: <PsychologyIcon /> },
  { name: 'Startups', icon: <BusinessIcon /> },
  { name: 'Analytics', icon: <TrendingIcon /> },
];

export async function generateMetadata(_, parent) {
  const previousImages = (await parent).openGraph?.images || [];
  return {
    title: 'Blog - Insights and Updates from ' + APP_NAME,
    description: 'Stay updated with the latest trends, tips, and insights in hiring and recruitment from the ' + APP_NAME + ' blog.',
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/resources/blog`,
    openGraph: {
      images: [
        process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
        ...previousImages,
      ],
    },
  };
}

export default function BlogPage() {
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

      <BlogHero />
      <BlogClient blogPosts={blogPosts} categories={categories} />
      <HelpCenterSection />
      <Footer />
      <ChatWindow autoOpen={false} />
    </Box>
  );
}
