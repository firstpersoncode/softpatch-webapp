import { Box, Container } from '@mui/material';
import Header from '@/components/Header';
import Footer from '@/components/publicPages/home/Footer';
import HeroSection from '@/components/publicPages/careers/HeroSection';
import WhyJoinUs from '@/components/publicPages/careers/WhyJoinUs';
import CareersClient from '@/components/publicPages/careers/CareersClient';
import HeaderMenu from '@/components/HeaderMenu';
import { APP_NAME } from '@/utils/constants';
import ChatWindow from '@/components/publicPages/home/ChatWindow';
import HelpCenterSection from '@/components/publicPages/home/HelpCenterSection';

const jobs = [
  {
    id: 1,
    title: 'Senior Full Stack Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description:
      'Join our engineering team to build scalable features that impact thousands of companies worldwide. Work with React, Node.js, and modern cloud technologies.',
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
  },
  {
    id: 2,
    title: 'Product Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    description:
      'Create intuitive and beautiful user experiences for our talent platform. Lead design projects from concept to implementation.',
    skills: [
      'Figma',
      'UI/UX',
      'Design Systems',
      'User Research',
      'Prototyping',
    ],
  },
  {
    id: 3,
    title: 'DevOps Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description:
      'Build and maintain our cloud infrastructure. Implement CI/CD pipelines and ensure system reliability and security.',
    skills: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'CI/CD'],
  },
  {
    id: 4,
    title: 'Customer Success Manager',
    department: 'Customer Success',
    location: 'United States',
    type: 'Full-time',
    description:
      'Help our customers succeed by providing exceptional support and guidance. Build strong relationships and drive product adoption.',
    skills: ['Customer Success', 'Communication', 'SaaS', 'Account Management'],
  },
  {
    id: 5,
    title: 'Marketing Manager',
    department: 'Marketing',
    location: 'Remote',
    type: 'Full-time',
    description:
      'Lead marketing initiatives to grow our brand and customer base. Develop and execute data-driven marketing strategies.',
    skills: [
      'Digital Marketing',
      'Content Marketing',
      'SEO',
      'Analytics',
      'Growth',
    ],
  },
  {
    id: 6,
    title: 'Data Scientist',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description:
      'Build ML models to improve talent matching and recommendations. Work with large datasets to derive actionable insights.',
    skills: ['Python', 'Machine Learning', 'SQL', 'TensorFlow', 'Statistics'],
  },
  {
    id: 7,
    title: 'Sales Development Representative',
    department: 'Sales',
    location: 'Europe',
    type: 'Full-time',
    description:
      'Generate and qualify leads for our sales team. Be the first point of contact for potential customers in the European market.',
    skills: ['Sales', 'Lead Generation', 'CRM', 'Communication', 'B2B'],
  },
  {
    id: 8,
    title: 'Technical Writer',
    department: 'Product',
    location: 'Remote',
    type: 'Contract',
    description:
      'Create clear and comprehensive documentation for our platform. Help users and developers understand our products.',
    skills: [
      'Technical Writing',
      'Documentation',
      'API Documentation',
      'Content',
    ],
  },
  {
    id: 9,
    title: 'Frontend Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description:
      'Build beautiful and performant web applications using modern frontend technologies. Focus on user experience and accessibility.',
    skills: ['React', 'Next.js', 'TypeScript', 'CSS', 'Web Performance'],
  },
  {
    id: 10,
    title: 'HR Business Partner',
    department: 'People',
    location: 'Remote',
    type: 'Full-time',
    description:
      'Partner with leadership to drive people strategies. Foster a positive culture and support employee development.',
    skills: ['HR', 'People Operations', 'Talent Development', 'Culture'],
  },
];

const departments = [...new Set(jobs.map((job) => job.department))].sort();

const locations = [...new Set(jobs.map((job) => job.location))].sort();

export async function generateMetadata(_, parent) {
  const previousImages = (await parent).openGraph?.images || [];
  return {
    title: 'Careers - Join the Team at ' + APP_NAME,
    description: 'Explore exciting career opportunities and join the team at ' + APP_NAME + '. Find your next role and help us transform the hiring process.',
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/company/careers`,
    openGraph: {
      images: [
        process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
        ...previousImages,
      ],
    },
  };
}

export default function CareersPage() {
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
                  { label: 'About Us', href: '/company' },
                  { label: 'Partners', href: '/company/partners' },
                  { label: 'Careers', href: '/company/careers' },
                  { label: 'Press', href: '/company/press' },
                ]}
              />
            }
          />
        </Container>
      </Box>

      <HeroSection />

      <WhyJoinUs />
      
      <CareersClient
        jobs={[]}
        departments={departments}
        locations={locations}
      />
      
      <HelpCenterSection />
      <Footer />
      <ChatWindow autoOpen={false} />
    </Box>
  );
}
