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
    title: 'GDPR Compliance - Legal Information for ' + APP_NAME,
    description:
      'Read about our compliance with the General Data Protection Regulation (GDPR) and how ' +
      APP_NAME +
      ' protects your personal data.',
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/legal/gdpr`,
    openGraph: {
      images: [
        process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
        ...previousImages,
      ],
    },
  };
}

export default function GDPRPage() {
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
              GDPR Compliance
            </Typography>
            <Typography
              variant='body1'
              sx={{
                color: 'text.secondary',
                fontSize: '1rem',
              }}
            >
              General Data Protection Regulation
            </Typography>
            <Typography
              variant='body2'
              sx={{
                color: 'text.secondary',
                fontSize: '0.875rem',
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
                {APP_NAME} is committed to protecting the privacy and personal
                data of all individuals in the European Union (EU) and European
                Economic Area (EEA) in compliance with the General Data
                Protection Regulation (GDPR). This page outlines our GDPR
                compliance measures and your rights under this regulation.
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                The GDPR gives individuals in the EU/EEA greater control over
                their personal data and imposes strict obligations on
                organizations that process such data. We are fully committed to
                meeting these requirements and protecting your privacy rights.
              </Typography>
            </Box>

            <Divider />

            {/* Data Controller */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                1. Data Controller Information
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                {APP_NAME}, Inc. is the data controller responsible for your
                personal data. We determine the purposes and means of processing
                your personal information.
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
                  <strong>Data Controller:</strong> {APP_NAME}, Inc.
                </Typography>
                <Typography variant='body1' sx={{ mb: 1 }}>
                  <strong>Address:</strong> {process.env.NEXT_PUBLIC_SUPPORT_OFFICE}
                </Typography>
                <Typography variant='body1' sx={{ mb: 1 }}>
                  <strong>EU Representative:</strong> {APP_NAME} Europe GDPR
                  Services
                </Typography>
                <Typography variant='body1' sx={{ mb: 1 }}>
                  <strong>Email:</strong>{' '}
                  <Typography
                    component='a'
                    href={`mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}`}
                    sx={{ color: 'primary.main', textDecoration: 'none' }}
                  >
                    {process.env.NEXT_PUBLIC_SUPPORT_EMAIL}
                  </Typography>
                </Typography>
                <Typography variant='body1'>
                  <strong>Data Protection Officer:</strong>{' '}
                  <Typography
                    component='a'
                    href={`mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}`}
                    sx={{ color: 'primary.main', textDecoration: 'none' }}
                  >
                    {process.env.NEXT_PUBLIC_SUPPORT_EMAIL}
                  </Typography>
                </Typography>
              </Box>
            </Box>

            <Divider />

            {/* Legal Basis */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                2. Legal Basis for Processing
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We process your personal data only when we have a valid legal
                basis under GDPR. The legal bases we rely on include:
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                2.1 Consent
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We obtain your explicit consent before processing certain types
                of personal data, such as marketing communications or optional
                profile information. You can withdraw your consent at any time.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                2.2 Contractual Necessity
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We process personal data necessary to perform our contract with
                you, such as providing access to our platform, matching job
                seekers with opportunities, and processing payments.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                2.3 Legitimate Interests
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We process data based on our legitimate business interests, such
                as improving our services, preventing fraud, and ensuring
                platform security, provided these interests do not override your
                rights and freedoms.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                2.4 Legal Obligations
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                We process personal data when required to comply with legal
                obligations, such as tax laws, employment regulations, and court
                orders.
              </Typography>
            </Box>

            <Divider />

            {/* Your Rights */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                3. Your Rights Under GDPR
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                As a data subject under GDPR, you have the following rights:
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                3.1 Right of Access
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                You have the right to request confirmation of whether we process
                your personal data and to obtain a copy of your data. We will
                provide this information in a commonly used electronic format.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                3.2 Right to Rectification
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                You have the right to request correction of inaccurate or
                incomplete personal data. You can update most information
                directly through your account settings.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                3.3 Right to Erasure (&quot;Right to be Forgotten&quot;)
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                You have the right to request deletion of your personal data
                under certain circumstances, such as when the data is no longer
                necessary for its original purpose or when you withdraw consent.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                3.4 Right to Restriction of Processing
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                You can request that we limit the processing of your personal
                data in specific situations, such as when you contest the
                accuracy of the data or object to processing.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                3.5 Right to Data Portability
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                You have the right to receive your personal data in a
                structured, commonly used, and machine-readable format and to
                transmit that data to another controller.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                3.6 Right to Object
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                You have the right to object to processing based on legitimate
                interests or for direct marketing purposes. We will cease
                processing unless we have compelling legitimate grounds.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                3.7 Right to Withdraw Consent
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                Where we process your data based on consent, you have the right
                to withdraw that consent at any time. This does not affect the
                lawfulness of processing before withdrawal.
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                3.8 Right to Lodge a Complaint
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                You have the right to lodge a complaint with a supervisory
                authority in the EU member state of your residence, place of
                work, or where an alleged infringement occurred.
              </Typography>
            </Box>

            <Divider />

            {/* How to Exercise Rights */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                4. How to Exercise Your Rights
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                To exercise any of your GDPR rights, you can:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Access your account settings to update or download your data' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText
                    primary={
                      <>
                        Email us at{' '}
                        <Typography
                          component='a'
                          href={`mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}`}
                          sx={{
                            color: 'primary.main',
                            textDecoration: 'none',
                          }}
                        >
                          {process.env.NEXT_PUBLIC_SUPPORT_EMAIL}
                        </Typography>{' '}
                        with your request
                      </>
                    }
                  />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Use our dedicated GDPR request form (available in your account)' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Contact our Data Protection Officer directly' />
                </ListItem>
              </List>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mt: 2 }}>
                We will respond to your request within one month, though this
                may be extended by two additional months in complex cases. We
                will inform you of any such extension and the reasons for the
                delay.
              </Typography>
            </Box>

            <Divider />

            {/* Data Processing */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                5. Personal Data We Process
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We process the following categories of personal data:
              </Typography>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 2 }}>
                5.1 Identity Data
              </Typography>
              <List sx={{ pl: 2, mb: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Name, date of birth, nationality' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Profile photographs' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Government-issued ID (when required for verification)' />
                </ListItem>
              </List>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                5.2 Contact Data
              </Typography>
              <List sx={{ pl: 2, mb: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Email address, phone number' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Mailing address' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Social media profiles' />
                </ListItem>
              </List>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                5.3 Professional Data
              </Typography>
              <List sx={{ pl: 2, mb: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Work experience, education, qualifications' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Skills, certifications, portfolio' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Resume and cover letters' />
                </ListItem>
              </List>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                5.4 Financial Data
              </Typography>
              <List sx={{ pl: 2, mb: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Payment card information (processed by third-party payment processors)' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Billing address and transaction history' />
                </ListItem>
              </List>

              <Typography variant='h6' sx={{ fontWeight: 600, mb: 1.5, mt: 3 }}>
                5.5 Technical Data
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='IP address, browser type, device information' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Cookies and usage data' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Log files and analytics data' />
                </ListItem>
              </List>
            </Box>

            <Divider />

            {/* Data Sharing */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                6. Data Sharing and Third Parties
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We may share your personal data with the following categories of
                recipients:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText
                    primary='Other Users'
                    secondary='Job seekers and recruiters who use our platform'
                  />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText
                    primary='Service Providers'
                    secondary='Cloud hosting, payment processing, email delivery, analytics'
                  />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText
                    primary='Legal and Regulatory Authorities'
                    secondary='When required by law or to protect our rights'
                  />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText
                    primary='Business Partners'
                    secondary='With your consent for specific services or integrations'
                  />
                </ListItem>
              </List>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mt: 2 }}>
                All third-party service providers are required to implement
                appropriate security measures and process personal data only as
                instructed by us and in compliance with GDPR.
              </Typography>
            </Box>

            <Divider />

            {/* International Transfers */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                7. International Data Transfers
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                As we operate globally, your personal data may be transferred to
                and processed in countries outside the EU/EEA, including the
                United States. We ensure such transfers comply with GDPR
                through:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Standard Contractual Clauses (SCCs) approved by the European Commission' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Data Processing Agreements with third-party processors' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Adequacy decisions by the European Commission' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Additional safeguards such as encryption and access controls' />
                </ListItem>
              </List>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mt: 2 }}>
                You can request a copy of the safeguards we have in place for
                international transfers by contacting our Data Protection
                Officer.
              </Typography>
            </Box>

            <Divider />

            {/* Data Retention */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                8. Data Retention
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We retain personal data only for as long as necessary to fulfill
                the purposes for which it was collected, including:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Active accounts: Data retained while your account remains active' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Closed accounts: Data deleted within 90 days unless legal obligations require retention' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Financial records: Retained for 7 years to comply with tax and accounting laws' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Marketing data: Retained until you opt out or withdraw consent' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Legal claims: Data retained for the statute of limitations period' />
                </ListItem>
              </List>
            </Box>

            <Divider />

            {/* Security Measures */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                9. Security Measures
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We implement technical and organizational measures to ensure a
                level of security appropriate to the risk, including:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Encryption of data in transit (TLS/SSL) and at rest (AES-256)' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Regular security assessments and penetration testing' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Access controls and authentication mechanisms' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Employee training on data protection and security' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Incident response and breach notification procedures' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Regular backups and disaster recovery plans' />
                </ListItem>
              </List>
            </Box>

            <Divider />

            {/* Data Breach */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                10. Data Breach Notification
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                In the event of a data breach that is likely to result in a risk
                to your rights and freedoms, we will:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Notify the relevant supervisory authority within 72 hours of becoming aware of the breach' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Notify affected individuals without undue delay if the breach is likely to result in a high risk' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Provide information about the nature of the breach, potential consequences, and measures taken' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Take immediate steps to contain and remediate the breach' />
                </ListItem>
              </List>
            </Box>

            <Divider />

            {/* Cookies */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                11. Cookies and Tracking Technologies
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We use cookies and similar technologies in compliance with the
                ePrivacy Directive. We obtain your consent before placing
                non-essential cookies on your device. You can manage your cookie
                preferences through:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Our cookie consent banner when you first visit our website' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Your browser settings to block or delete cookies' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Your account privacy settings' />
                </ListItem>
              </List>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mt: 2 }}>
                For detailed information about our use of cookies, please refer
                to our Cookie Policy.
              </Typography>
            </Box>

            <Divider />

            {/* Automated Decision Making */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                12. Automated Decision-Making and Profiling
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                We use automated processing and algorithms to match job seekers
                with opportunities and to improve our services. However, we do
                not make solely automated decisions that produce legal effects
                or similarly significantly affect you without human
                intervention.
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                You have the right to request human intervention, express your
                point of view, and contest any automated decision. Our matching
                algorithms are designed to be transparent, and you can request
                information about the logic involved in automated processing.
              </Typography>
            </Box>

            <Divider />

            {/* Children's Data */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                13. Children&apos;s Data
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                Our services are not intended for individuals under the age of
                16 (or the applicable age of digital consent in your country).
                We do not knowingly collect personal data from children. If we
                become aware that we have collected data from a child without
                appropriate consent, we will take steps to delete that
                information promptly.
              </Typography>
            </Box>

            <Divider />

            {/* Updates */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                14. Updates to This Policy
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8 }}>
                We may update this GDPR compliance statement from time to time
                to reflect changes in our practices or legal requirements. We
                will notify you of significant changes by posting a notice on
                our platform or by email. Your continued use of our services
                after such changes constitutes acceptance of the updated policy.
              </Typography>
            </Box>

            <Divider />

            {/* Contact */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                15. Contact Information
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                For any questions, concerns, or requests regarding GDPR
                compliance or to exercise your rights, please contact:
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
                understood, and agree to be bound by this GDPR.
              </Typography>
            </Box>

            <Divider />

            {/* Supervisory Authority */}
            <Box>
              <Typography
                variant='h5'
                sx={{ fontWeight: 600, mb: 2, color: 'primary.main' }}
              >
                16. Supervisory Authority
              </Typography>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mb: 2 }}>
                If you believe we have not addressed your concerns adequately,
                you have the right to lodge a complaint with a supervisory
                authority. You can contact the supervisory authority in:
              </Typography>
              <List sx={{ pl: 2 }}>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='The EU member state of your habitual residence' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='Your place of work' />
                </ListItem>
                <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
                  <ListItemText primary='The place where the alleged infringement occurred' />
                </ListItem>
              </List>
              <Typography variant='body1' sx={{ lineHeight: 1.8, mt: 2 }}>
                A list of supervisory authorities can be found at:{' '}
                <Typography
                  component='a'
                  href='https://edpb.europa.eu/about-edpb/board/members_en'
                  target='_blank'
                  rel='noopener noreferrer'
                  sx={{ color: 'primary.main', textDecoration: 'none' }}
                >
                  https://edpb.europa.eu/about-edpb/board/members_en
                </Typography>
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
