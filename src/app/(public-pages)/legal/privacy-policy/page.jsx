import {
  Box,
  Container,
  Typography,
  Stack,
  Divider,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import Header from '@/components/Header';
import Footer from '@/components/publicPages/home/Footer';
import { APP_NAME } from '@/utils/constants';
import Link from 'next/link';
import HeaderMenu from '@/components/HeaderMenu';
import { format } from 'date-fns';
import ChatWindow from '@/components/publicPages/home/ChatWindow';
import HelpCenterSection from '@/components/publicPages/home/HelpCenterSection';

export async function generateMetadata(_, parent) {
  const previousImages = (await parent).openGraph?.images || [];
  return {
    title: 'Privacy Policy - Legal Information for ' + APP_NAME,
    description:
      'Read the privacy policy and learn how ' +
      APP_NAME +
      ' protects your personal information.',
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/legal/privacy-policy`,
    openGraph: {
      images: [
        process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
        ...previousImages,
      ],
    },
  };
}

export default function PrivacyPolicyPage() {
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
                  { label: 'Privacy Policy', href: '/legal/privacy-policy' },
                  { label: 'Terms of Service', href: '/legal/terms-of-service' },
                  { label: 'GDPR', href: '/legal/gdpr' },
                ]}
              />
            }
          />
        </Container>
      </Box>

      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'white',
          py: { xs: 6, md: 8 },
          mb: 6,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth='md'>
          <Stack spacing={2} alignItems='center' textAlign='center'>
            <Typography
              variant='h2'
              sx={{
                fontSize: { xs: '2rem', md: '3rem' },
                fontWeight: 700,
                color: 'text.primary',
              }}
            >
              Privacy Policy
            </Typography>
            <Typography
              variant='body1'
              sx={{
                color: 'text.secondary',
                fontSize: '1rem',
              }}
            >
              Last Updated: {format(new Date(), 'MMMM d, yyyy')}
            </Typography>
          </Stack>
        </Container>
      </Box>

      {/* Content */}
      <Container maxWidth='lg' sx={{ pb: 10 }}>
        <Box
          sx={{
            bgcolor: 'white',
            borderRadius: 2,
            p: { xs: 3, md: 5 },
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Stack spacing={4}>
            {/* Introduction */}
            <Box>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                Welcome to {APP_NAME}. We are committed to protecting your
                privacy and ensuring the security of your personal information.
                This Privacy Policy explains how we collect, use, disclose, and
                safeguard your information when you use our platform and
                services.
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                By accessing or using {APP_NAME}, you agree to the terms of this
                Privacy Policy. If you do not agree with our policies and
                practices, please do not use our services.
              </Typography>
            </Box>

            <Divider />

            {/* Information We Collect */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                1. Information We Collect
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                1.1 Personal Information
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We collect personal information that you voluntarily provide
                when registering for an account, creating a profile, or using
                our services:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Name, email address, and contact information' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Professional information (work experience, education, skills)' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Resume and portfolio documents' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Company information for recruiters' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Payment and billing information' />
                </ListItem>
              </List>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                1.2 Usage Information
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We automatically collect certain information about your device
                and how you interact with our platform:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='IP address, browser type, and operating system' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Pages visited, time spent, and navigation patterns' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Referring URLs and search terms' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Device identifiers and mobile network information' />
                </ListItem>
              </List>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                1.3 Cookies and Tracking Technologies
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                We use cookies, web beacons, and similar technologies to enhance
                your experience, analyze usage patterns, and deliver
                personalized content. You can control cookie preferences through
                your browser settings.
              </Typography>
            </Box>

            <Divider />

            {/* How We Use Your Information */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                2. How We Use Your Information
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We use the collected information for the following purposes:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Provide, operate, and maintain our services' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Match candidates with job opportunities' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Process transactions and send transaction notifications' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Improve and personalize user experience' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Communicate with you about updates, security alerts, and support' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Analyze usage patterns and platform performance' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Detect, prevent, and address technical issues and fraud' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Comply with legal obligations and enforce our terms' />
                </ListItem>
              </List>
            </Box>

            <Divider />

            {/* Information Sharing */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                3. Information Sharing and Disclosure
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We may share your information in the following circumstances:
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                3.1 With Other Users
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                Job seekers&apos; profiles may be visible to recruiters and
                hiring companies. Recruiters&apos; company information may be
                visible to candidates.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                3.2 Service Providers
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We share information with third-party service providers who
                assist in operating our platform, processing payments, analyzing
                data, and providing customer support.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                3.3 Legal Requirements
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We may disclose information to comply with legal obligations,
                respond to lawful requests, protect our rights, and ensure the
                safety of our users.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                3.4 Business Transfers
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                In the event of a merger, acquisition, or sale of assets, your
                information may be transferred to the acquiring entity.
              </Typography>
            </Box>

            <Divider />

            {/* Data Security */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                4. Data Security
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We implement industry-standard security measures to protect your
                personal information from unauthorized access, disclosure,
                alteration, and destruction. These measures include:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Encryption of data in transit and at rest' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Regular security audits and penetration testing' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Access controls and authentication protocols' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Employee training on data protection practices' />
                </ListItem>
              </List>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mt: 2 }}>
                However, no method of transmission over the internet is 100%
                secure, and we cannot guarantee absolute security.
              </Typography>
            </Box>

            <Divider />

            {/* Your Rights */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                5. Your Rights and Choices
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                You have the following rights regarding your personal
                information:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText
                    primary='Access and Review'
                    secondary='Request access to your personal information'
                  />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText
                    primary='Correction'
                    secondary='Update or correct inaccurate information'
                  />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText
                    primary='Deletion'
                    secondary='Request deletion of your personal information'
                  />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText
                    primary='Opt-Out'
                    secondary='Unsubscribe from marketing communications'
                  />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText
                    primary='Data Portability'
                    secondary='Request a copy of your data in a portable format'
                  />
                </ListItem>
              </List>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mt: 2 }}>
                To exercise these rights, please contact us at{' '}
                <Typography
                  component='a'
                  href={`mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}`}
                  sx={{ color: 'primary.main', textDecoration: 'none' }}
                >
                  {process.env.NEXT_PUBLIC_SUPPORT_EMAIL}
                </Typography>
                .
              </Typography>
            </Box>

            <Divider />

            {/* Data Retention */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                6. Data Retention
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                We retain your personal information for as long as necessary to
                provide our services, comply with legal obligations, resolve
                disputes, and enforce our agreements. When you delete your
                account, we will delete or anonymize your information within a
                reasonable timeframe, unless we are required to retain it for
                legal purposes.
              </Typography>
            </Box>

            <Divider />

            {/* Children's Privacy */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                7. Children&apos;s Privacy
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                Our services are not intended for individuals under the age of
                16. We do not knowingly collect personal information from
                children. If we become aware that we have collected information
                from a child without parental consent, we will take steps to
                delete that information.
              </Typography>
            </Box>

            <Divider />

            {/* International Transfers */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                8. International Data Transfers
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                Your information may be transferred to and processed in
                countries other than your country of residence. We ensure
                appropriate safeguards are in place to protect your information
                in accordance with this Privacy Policy and applicable data
                protection laws.
              </Typography>
            </Box>

            <Divider />

            {/* Third-Party Links */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                9. Third-Party Links
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                Our platform may contain links to third-party websites or
                services. We are not responsible for the privacy practices of
                these external sites. We encourage you to review their privacy
                policies before providing any personal information.
              </Typography>
            </Box>

            <Divider />

            {/* Changes to Policy */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                10. Changes to This Privacy Policy
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                We may update this Privacy Policy from time to time to reflect
                changes in our practices or legal requirements. We will notify
                you of significant changes by posting the updated policy on our
                platform and updating the &quot;Last Updated&quot; date. Your
                continued use of our services after such changes constitutes
                your acceptance of the updated policy.
              </Typography>
            </Box>

            <Divider />

            {/* Contact */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                11. Contact Us
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                If you have any questions, concerns, or requests regarding this
                Privacy Policy or our data practices, please contact us:
              </Typography>
              <Box
                sx={{
                  bgcolor: '#f8fafc',
                  p: 3,
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Typography variant='body1' sx={{ mb: 1 }}>
                  <strong>Email:</strong>{' '}
                  <Link
                    href={`mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}`}
                  >
                    <Typography
                      sx={{ color: 'primary.main', textDecoration: 'none' }}
                    >
                      {process.env.NEXT_PUBLIC_SUPPORT_EMAIL}
                    </Typography>
                  </Link>
                </Typography>
                <Typography variant='body1' sx={{ mb: 1 }}>
                  <strong>Address:</strong> {APP_NAME}, Inc.
                  <br />
                  {process.env.NEXT_PUBLIC_SUPPORT_OFFICE}
                </Typography>
                <Typography variant='body1'>
                  <strong>Phone:</strong>{' '}
                  <Link
                    href={`tel:${process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP}`}
                  >
                    <Typography
                      sx={{ color: 'primary.main', textDecoration: 'none' }}
                    >
                      {process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP}
                    </Typography>
                  </Link>
                </Typography>
              </Box>
            </Box>

            {/* Acknowledgment */}
            <Box
              sx={{
                bgcolor: '#f0f9ff',
                p: 3,
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'primary.light',
                mt: 4,
              }}
            >
              <Typography
                variant='body1'
                sx={{ lineHeight: 1.8, fontWeight: 500 }}
              >
                By using {APP_NAME}, you acknowledge that you have read,
                understood, and agree to be bound by this Privacy Policy.
              </Typography>
            </Box>
          </Stack>
        </Box>

      </Container>

      <HelpCenterSection />
      <Footer />
      <ChatWindow autoOpen={false} />
    </Box>
  );
}
