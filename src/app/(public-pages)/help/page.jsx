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
import { FAQ } from '@/utils/faq';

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
      <HelpClient faqCategories={FAQ} helpCards={helpCards} />

      <Footer />
    </Box>
  );
}
