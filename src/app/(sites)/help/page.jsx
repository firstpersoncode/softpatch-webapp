import { Box, Container, Stack } from '@mui/material';
import {
  HelpOutline as HelpIcon,
  Email as EmailIcon,
  Chat as ChatIcon,
  WorkOutline as WorkIcon,
  PersonOutline as PersonIcon,
} from '@mui/icons-material';
import Header from '@/components/Header';
import Footer from '@/components/home/Footer';
import HelpHero from '@/components/help/HelpHero';
import HelpClient from '@/components/help/HelpClient';
import { APP_NAME } from '@/utils/constants';
import HeaderMenu from '@/components/HeaderMenu';

const faqCategories = [
  {
    id: 'general',
    title: 'General',
    icon: <HelpIcon />,
    questions: [
      {
        question: `What is ${APP_NAME}?`,
        answer: `${APP_NAME} is a comprehensive talent matching platform that connects skilled professionals with companies looking for talent. We serve both recruiters and job seekers, providing tools for job postings, applications, assessments, and talent management.`,
      },
      {
        question: 'How do I get started?',
        answer:
          "Simply sign up for an account and choose your role (Recruiter or Talent). Complete your profile, and you'll be ready to start posting jobs or applying to openings based on your role.",
      },
      {
        question: `Is ${APP_NAME} free to use?`,
        answer:
          'We offer both free and premium plans. Basic features are available for free, while advanced features like unlimited job postings, priority support, and advanced analytics are available with our premium plans.',
      },
    ],
  },
  {
    id: 'recruiters',
    title: 'For Recruiters',
    icon: <WorkIcon />,
    questions: [
      {
        question: 'How do I post a job opening?',
        answer:
          'Navigate to your recruiter dashboard, click on "Post New Opening," fill in the job details including title, description, requirements, and compensation. You can also add custom assessments to filter candidates.',
      },
      {
        question: 'Can I manage multiple job openings?',
        answer:
          'Yes, you can create and manage unlimited job openings (on premium plans). Each opening has its own pipeline where you can track applicants through different stages.',
      },
      {
        question: 'How do assessments work?',
        answer:
          "You can create custom assessments to evaluate candidates' skills. Assessments can include multiple-choice questions, coding challenges, or custom tasks. Results are automatically scored and displayed in the candidate's profile.",
      },
      {
        question: 'Can I collaborate with my team?',
        answer:
          'Yes, you can invite team members to your agency or company account. Team members can collaborate on job postings, review candidates, and manage the hiring pipeline together.',
      },
    ],
  },
  {
    id: 'talents',
    title: 'For Talents',
    icon: <PersonIcon />,
    questions: [
      {
        question: 'How do I create a strong profile?',
        answer:
          'Complete all sections of your profile including work experience, education, skills, and portfolio. Add relevant certifications, upload your resume, and ensure your profile picture is professional.',
      },
      {
        question: 'How do I apply for jobs?',
        answer:
          'Browse available openings, click on positions that interest you, and click "Apply." Some positions may require you to complete an assessment or answer additional questions.',
      },
      {
        question: 'Can I track my applications?',
        answer:
          "Yes, your dashboard shows all your active applications and their current status. You'll receive notifications when there are updates on your applications.",
      },
      {
        question: 'What if I need to update my application?',
        answer:
          'You can update your profile at any time, and changes will be reflected in all your active applications. However, once submitted, you cannot edit application-specific responses.',
      },
    ],
  },
];

const helpCards = [
  {
    title: 'Email Support',
    href: `mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}`,
    description: 'Get help from our support team via email',
    icon: <EmailIcon sx={{ fontSize: 40 }} />,
    action: 'Contact Us',
  },
  {
    title: 'Live Chat',
    href: `https://wa.me/${process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP?.replace(
      '+',
      ''
    )}?text=I'm%20looking%20for%20help%20with%20${APP_NAME}`,
    description: 'Chat with us in real-time for quick answers',
    icon: <ChatIcon sx={{ fontSize: 40 }} />,
    action: 'Start Chat',
  },
];

export async function generateMetadata(_, parent) {
  const previousImages = (await parent).openGraph?.images || [];
  return {
    title: 'Help - Support and FAQs for ' + APP_NAME,
    description:
      'Find answers to common questions and get support for using ' +
      APP_NAME +
      '.',
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/help`,
    openGraph: {
      images: [
        process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
        ...previousImages,
      ],
    },
  };
}

export default function HelpPage() {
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
                  { label: 'Help', href: '/help' },
                  { label: 'Blog', href: '/blog' },
                  { label: 'Case Studies', href: '/case-studies' },
                ]}
              />
            }
          />
        </Container>
      </Box>

      <HelpHero />
      <HelpClient faqCategories={faqCategories} helpCards={helpCards} />

      <Footer />
    </Box>
  );
}
