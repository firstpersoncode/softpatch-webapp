import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Stack,
  Button,
} from '@mui/material';
import {
  Download as DownloadIcon,
  Image as ImageIcon,
  Description as DocumentIcon,
  Person as PersonIcon,
} from '@mui/icons-material';

const resources = [
  {
    icon: <ImageIcon />,
    title: 'Brand Assets',
    description: 'Logos, colors, and brand guidelines',
    action: 'Download Assets',
  },
  {
    icon: <DocumentIcon />,
    title: 'Company Info',
    description: 'Fact sheet, company overview, and stats',
    action: 'Download PDF',
  },
  {
    icon: <PersonIcon />,
    title: 'Executive Bios',
    description: 'Leadership team photos and biographies',
    action: 'Download Bios',
  },
];

export default function PressKit() {
  return (
    <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: 'white' }}>
      <Container maxWidth="lg">
        <Stack spacing={4}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: '2rem', md: '2.5rem' },
                fontWeight: 700,
                mb: 2,
              }}
            >
              Press Kit
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: '1.125rem',
                color: 'text.secondary',
                maxWidth: 700,
                mx: 'auto',
              }}
            >
              Download our media resources for your articles and publications
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {resources.map((resource, index) => (
              <Grid size={{ xs: 12, md: 4 }} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    boxShadow: 'none',
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'all 0.3s',
                    '&:hover': {
                      boxShadow: 4,
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <Stack spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 64,
                          height: 64,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          bgcolor: 'primary.light',
                          borderRadius: 2,
                          color: 'white',
                          '& svg': { fontSize: 32 },
                        }}
                      >
                        {resource.icon}
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {resource.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: 'text.secondary', mb: 2 }}
                      >
                        {resource.description}
                      </Typography>
                      <Button
                        variant="outlined"
                        startIcon={<DownloadIcon />}
                        sx={{ textTransform: 'none' }}
                      >
                        {resource.action}
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
}
