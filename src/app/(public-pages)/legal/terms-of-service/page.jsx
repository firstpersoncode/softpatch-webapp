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
    title: 'Terms of Service - Legal Information for ' + APP_NAME,
    description:
      'Read the terms of service and learn about your rights and responsibilities when using ' +
      APP_NAME +
      '.',
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/legal/terms-of-service`,
    openGraph: {
      images: [
        process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
        ...previousImages,
      ],
    },
  };
}

export default function TermsOfServicePage() {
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
              Terms of Service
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
                Welcome to {APP_NAME}. These Terms of Service
                (&quot;Terms&quot;) govern your access to and use of our
                platform, website, and services (collectively, the
                &quot;Services&quot;). By accessing or using our Services, you
                agree to be bound by these Terms.
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                Please read these Terms carefully before using our Services. If
                you do not agree to these Terms, you may not access or use our
                Services.
              </Typography>
            </Box>

            <Divider />

            {/* Acceptance of Terms */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                1. Acceptance of Terms
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                By creating an account, accessing, or using {APP_NAME}, you
                acknowledge that you have read, understood, and agree to be
                bound by these Terms and our Privacy Policy. If you are using
                our Services on behalf of an organization, you represent and
                warrant that you have the authority to bind that organization to
                these Terms.
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                You must be at least 16 years old to use our Services. By using
                our Services, you represent and warrant that you meet this age
                requirement.
              </Typography>
            </Box>

            <Divider />

            {/* Account Registration */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                2. Account Registration and Security
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                2.1 Account Creation
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                To access certain features of our Services, you must create an
                account. You agree to:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Provide accurate, current, and complete information' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Maintain and promptly update your account information' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Maintain the security of your password and account' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Notify us immediately of any unauthorized access or security breach' />
                </ListItem>
              </List>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                2.2 Account Responsibility
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                You are responsible for all activities that occur under your
                account. We are not liable for any loss or damage arising from
                your failure to maintain account security. You may not share
                your account credentials or allow others to use your account.
              </Typography>
            </Box>

            <Divider />

            {/* User Roles */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                3. User Roles and Responsibilities
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                3.1 For Job Seekers (Talent)
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                As a job seeker, you agree to:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Provide truthful and accurate information about your qualifications, experience, and skills' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Not misrepresent your credentials or work history' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Respond professionally to recruiters and companies' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Comply with all applicable laws and regulations' />
                </ListItem>
              </List>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                3.2 For Recruiters and Companies
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                As a recruiter or company representative, you agree to:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Post only legitimate job opportunities' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Not discriminate based on protected characteristics' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Comply with employment laws and regulations' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Handle candidate information confidentially and responsibly' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Not use the platform for unauthorized recruitment or spam' />
                </ListItem>
              </List>
            </Box>

            <Divider />

            {/* Prohibited Conduct */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                4. Prohibited Conduct
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                You agree not to engage in any of the following prohibited
                activities:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Violate any applicable laws or regulations' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Infringe on intellectual property rights' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Post false, misleading, or fraudulent content' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Harass, abuse, or harm other users' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Distribute spam, malware, or viruses' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Attempt to gain unauthorized access to our systems' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Scrape, copy, or reverse engineer our Services' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Use automated tools to access our Services without permission' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Interfere with or disrupt our Services' />
                </ListItem>
              </List>
            </Box>

            <Divider />

            {/* Content and Intellectual Property */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                5. Content and Intellectual Property
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                5.1 Your Content
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                You retain ownership of any content you submit to our Services,
                including profiles, resumes, job postings, and communications
                (&quot;Your Content&quot;). By submitting Your Content, you
                grant us a worldwide, non-exclusive, royalty-free license to
                use, reproduce, modify, and display Your Content to provide and
                improve our Services.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                5.2 Our Content
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                All content on our platform, including text, graphics, logos,
                software, and design elements (&quot;Our Content&quot;), is
                owned by {APP_NAME} or our licensors and is protected by
                intellectual property laws. You may not use Our Content without
                our prior written permission.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                5.3 Feedback
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                If you provide feedback, suggestions, or ideas about our
                Services, you grant us the right to use such feedback without
                any obligation to you.
              </Typography>
            </Box>

            <Divider />

            {/* Payment Terms */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                6. Payment Terms
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                6.1 Subscription Plans
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                Certain features of our Services require paid subscriptions. By
                purchasing a subscription, you agree to pay the fees associated
                with your chosen plan. Subscription fees are billed in advance
                and are non-refundable except as required by law.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                6.2 Automatic Renewal
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                Subscriptions automatically renew at the end of each billing
                period unless you cancel before the renewal date. You can cancel
                your subscription at any time through your account settings.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                6.3 Price Changes
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                We reserve the right to change our pricing at any time. We will
                provide advance notice of price changes for existing
                subscribers. Your continued use of our Services after a price
                change constitutes acceptance of the new price.
              </Typography>
            </Box>

            <Divider />

            {/* Termination */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                7. Termination
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                7.1 Termination by You
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                You may terminate your account at any time by contacting us or
                using the account deletion feature in your settings. Upon
                termination, your access to our Services will cease, but certain
                obligations under these Terms will survive.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                7.2 Termination by Us
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                We reserve the right to suspend or terminate your account at any
                time, with or without notice, for violations of these Terms,
                fraudulent activity, or any other reason we deem appropriate. We
                are not liable for any damages resulting from account
                termination.
              </Typography>
            </Box>

            <Divider />

            {/* Disclaimers */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                8. Disclaimers and Warranties
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                OUR SERVICES ARE PROVIDED &quot;AS IS&quot; AND &quot;AS
                AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS
                OR IMPLIED. TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM
                ALL WARRANTIES, INCLUDING:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Warranties of merchantability, fitness for a particular purpose, and non-infringement' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Warranties regarding the accuracy, reliability, or availability of our Services' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Warranties that our Services will be uninterrupted, secure, or error-free' />
                </ListItem>
              </List>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mt: 2 }}>
                We do not guarantee that you will find employment or hire
                candidates through our Services. We are not responsible for the
                conduct of users or the accuracy of user-submitted content.
              </Typography>
            </Box>

            <Divider />

            {/* Limitation of Liability */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                9. Limitation of Liability
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                TO THE FULLEST EXTENT PERMITTED BY LAW, {APP_NAME.toUpperCase()}{' '}
                AND ITS AFFILIATES, OFFICERS, DIRECTORS, EMPLOYEES, AND AGENTS
                SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL,
                CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Loss of profits, revenue, or business opportunities' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Loss of data or content' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Personal injury or property damage' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Service interruptions or security breaches' />
                </ListItem>
              </List>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mt: 2 }}>
                Our total liability for any claims arising from or related to
                our Services shall not exceed the amount you paid us in the 12
                months preceding the claim, or $100, whichever is greater.
              </Typography>
            </Box>

            <Divider />

            {/* Indemnification */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                10. Indemnification
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                You agree to indemnify, defend, and hold harmless {APP_NAME} and
                its affiliates, officers, directors, employees, and agents from
                any claims, liabilities, damages, losses, costs, or expenses
                (including reasonable attorneys&apos; fees) arising from or
                related to: (a) your use of our Services; (b) your violation of
                these Terms; (c) your violation of any rights of third parties;
                or (d) Your Content.
              </Typography>
            </Box>

            <Divider />

            {/* Dispute Resolution */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                11. Dispute Resolution
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                11.1 Governing Law
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                These Terms shall be governed by and construed in accordance
                with the laws of the State of California, United States, without
                regard to its conflict of law provisions.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                11.2 Arbitration
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                Any disputes arising from or related to these Terms or our
                Services shall be resolved through binding arbitration, except
                that either party may seek injunctive relief in court. The
                arbitration shall be conducted by a single arbitrator in
                accordance with the rules of the American Arbitration
                Association.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                11.3 Class Action Waiver
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                You agree that any disputes shall be brought on an individual
                basis only, and not as a class action, consolidated action, or
                representative action. You waive your right to participate in a
                class action lawsuit or class-wide arbitration.
              </Typography>
            </Box>

            <Divider />

            {/* General Provisions */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                12. General Provisions
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                12.1 Modifications
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We reserve the right to modify these Terms at any time. We will
                notify you of material changes by posting the updated Terms on
                our platform and updating the &quot;Last Updated&quot; date.
                Your continued use of our Services after changes take effect
                constitutes acceptance of the modified Terms.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                12.2 Severability
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                If any provision of these Terms is found to be invalid or
                unenforceable, the remaining provisions shall remain in full
                force and effect.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                12.3 Entire Agreement
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                These Terms, together with our Privacy Policy, constitute the
                entire agreement between you and {APP_NAME} regarding our
                Services and supersede any prior agreements.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                12.4 Assignment
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                You may not assign or transfer these Terms without our prior
                written consent. We may assign these Terms at any time without
                notice to you.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                12.5 Waiver
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                Our failure to enforce any provision of these Terms shall not
                constitute a waiver of that provision or our right to enforce it
                in the future.
              </Typography>
            </Box>

            <Divider />

            {/* Contact */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                13. Contact Information
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                If you have any questions, concerns, or feedback regarding these
                Terms of Service, please contact us:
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
                understood, and agree to be bound by these Terms of Service.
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
