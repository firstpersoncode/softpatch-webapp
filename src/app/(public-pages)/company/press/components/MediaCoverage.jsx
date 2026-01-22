import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Stack,
} from '@mui/material';
import { OpenInNew as ExternalIcon } from '@mui/icons-material';
import { APP_NAME } from '@/app/utils/constants';

const coverage = [
  {
    outlet: 'TechCrunch',
    title: 'How ' + APP_NAME + ' is Revolutionizing Remote Hiring',
    date: '2025-10-15',
    url: '#',
  },
  {
    outlet: 'Forbes',
    title: 'Top HR Tech Platforms to Watch in 2025',
    date: '2025-09-22',
    url: '#',
  },
  {
    outlet: 'The Wall Street Journal',
    title: 'The Future of Talent Acquisition: AI and Automation',
    date: '2025-08-10',
    url: '#',
  },
  {
    outlet: 'VentureBeat',
    title: APP_NAME + ' Raises $20M Series A to Expand Global Platform',
    date: '2025-07-05',
    url: '#',
  },
  {
    outlet: 'HR Dive',
    title: 'New Tools Helping Companies Find Remote Talent Faster',
    date: '2025-06-18',
    url: '#',
  },
  {
    outlet: 'Business Insider',
    title: 'Startups Changing How We Hire in the Digital Age',
    date: '2025-05-30',
    url: '#',
  },
];

export default function MediaCoverage() {
  return (
    <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: '#f8fafc' }}>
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
              Media Coverage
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
              See what leading publications are saying about us
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {coverage.map((item, index) => (
              <Grid size={{ xs: 12, md: 6 }} key={index}>
                <Card
                  href={item.url}
                  target="_blank"
                  sx={{
                    height: '100%',
                    boxShadow: 'none',
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'white',
                    textDecoration: 'none',
                    transition: 'all 0.3s',
                    '&:hover': {
                      boxShadow: 4,
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Stack spacing={1.5}>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 700, color: 'primary.main' }}
                        >
                          {item.outlet}
                        </Typography>
                        <ExternalIcon
                          sx={{ fontSize: 20, color: 'text.secondary' }}
                        />
                      </Stack>
                      <Typography
                        variant="body1"
                        sx={{ fontWeight: 500, color: 'text.primary' }}
                      >
                        {item.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {new Date(item.date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </Typography>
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
