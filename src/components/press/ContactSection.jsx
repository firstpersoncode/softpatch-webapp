import { Box, Container, Typography, Stack } from '@mui/material';
import {
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
} from '@mui/icons-material';

const contacts = [
  {
    icon: <EmailIcon />,
    label: 'Email',
    value: process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
    href: `mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}`,
  },
  {
    icon: <PhoneIcon />,
    label: 'Phone',
    value: process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP,
    href: `tel:${process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP}`,
  },
  {
    icon: <LocationIcon />,
    label: 'Address',
    value: process.env.NEXT_PUBLIC_SUPPORT_OFFICE,
    href: null,
  },
];

export default function ContactSection() {
  return (
    <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: '#f8fafc' }}>
      <Container maxWidth="md">
        <Box
          sx={{
            bgcolor: 'white',
            borderRadius: 3,
            p: { xs: 4, md: 6 },
            textAlign: 'center',
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontSize: { xs: '1.75rem', md: '2rem' },
              fontWeight: 700,
              mb: 2,
            }}
          >
            Media Inquiries
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              mb: 4,
              fontSize: '1.125rem',
            }}
          >
            For press inquiries, interviews, or media requests, please reach out
            to our communications team
          </Typography>
          <Stack spacing={3} sx={{ maxWidth: 300, mx: 'auto' }}>
            {contacts.map((contact, index) => (
              <Stack
                key={index}
                direction="row"
                spacing={2}
                alignItems="center"
                sx={{ justifyContent: 'flex-start' }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'primary.light',
                    borderRadius: 1,
                    color: 'white',
                  }}
                >
                  {contact.icon}
                </Box>
                <Box sx={{ textAlign: 'left', flex: 1 }}>
                  <Typography
                    variant="caption"
                    sx={{ color: 'text.secondary', display: 'block' }}
                  >
                    {contact.label}
                  </Typography>
                  {contact.href ? (
                    <Typography
                      component="a"
                      href={contact.href}
                      variant="body1"
                      sx={{
                        fontWeight: 500,
                        color: 'text.primary',
                        textDecoration: 'none',
                        '&:hover': { color: 'primary.main' },
                      }}
                    >
                      {contact.value}
                    </Typography>
                  ) : (
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {contact.value}
                    </Typography>
                  )}
                </Box>
              </Stack>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
