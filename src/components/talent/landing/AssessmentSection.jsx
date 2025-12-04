'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  Avatar,
  Chip,
  Stack,
  useTheme,
} from '@mui/material';
import {
  Assessment,
  Code,
  BugReport,
  Psychology,
  Engineering,
} from '@mui/icons-material';
import Link from 'next/link';

export default function AssessmentSection() {
  const theme = useTheme();
  const assessmentCategories = [
    {
      icon: <Code />,
      title: 'Web Development',
      topics: ['React', 'Vue.js', 'Angular', 'Node.js', 'TypeScript'],
      color: '#6ec03aff',
    },
    {
      icon: <Engineering />,
      title: 'Software Engineering',
      topics: [
        'System Design',
        'Algorithms',
        'Data Structures',
        'Architecture',
      ],
      color: 'primary.main',
    },
    {
      icon: <BugReport />,
      title: 'Quality Assurance',
      topics: ['Test Automation', 'Manual Testing', 'Performance', 'Security'],
      color: 'secondary.main',
    },
    {
      icon: <Psychology />,
      title: 'Data Science & Analytics',
      topics: ['Python', 'Data Analysis', 'Statistics', 'Machine Learning'],
      color: '#ffa726',
    },
  ];

  return (
    <Box sx={{ py: 8, bgcolor: 'white' }}>
      <Container maxWidth='lg'>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant='h3'
            sx={{
              fontWeight: 700,
              color: '#2d3748',
              mb: 3,
            }}
          >
            Comprehensive Skill Assessment
          </Typography>

          <Typography
            variant='h6'
            sx={{
              color: '#4a5568',
              maxWidth: 700,
              mx: 'auto',
              lineHeight: 1.6,
              mb: 2,
            }}
          >
            Test and verify skills across multiple domains with our extensive
            library of professionally crafted assessments.
          </Typography>

          <Stack
            direction='row'
            spacing={2}
            sx={{
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 1,
            }}
          >
            <Chip
              label='500+ Assessment Topics'
              size='medium'
              sx={{ bgcolor: '#e3f2fd', color: '#1976d2' }}
            />
            <Chip
              label='Real-world Scenarios'
              size='medium'
              sx={{ bgcolor: '#e8f5e8', color: '#2e7d32' }}
            />
            <Chip
              label='Instant Results'
              size='medium'
              sx={{ bgcolor: '#fff3e0', color: '#f57c00' }}
            />
          </Stack>
        </Box>

        <Grid container spacing={4} sx={{ mb: 6 }}>
          {assessmentCategories.map((category, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Card
                sx={{
                  height: '100%',
                  p: 3,
                  textAlign: 'center',
                  border: `2px solid ${category.color}20`,
                  borderRadius: 4,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    borderColor: category.color,
                    boxShadow: `0 12px 40px ${category.color}30`,
                  },
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: category.color,
                    width: 60,
                    height: 60,
                    mx: 'auto',
                    mb: 2,
                  }}
                >
                  {category.icon}
                </Avatar>

                <Typography
                  variant='h6'
                  sx={{
                    fontWeight: 600,
                    mb: 2,
                    color: '#2d3748',
                  }}
                >
                  {category.title}
                </Typography>

                <Stack spacing={1}>
                  {category.topics.map((topic, topicIndex) => (
                    <Chip
                      key={topicIndex}
                      label={topic}
                      size='small'
                      sx={{
                        bgcolor: `${category.color}10`,
                        color: category.color,
                        fontWeight: 500,
                      }}
                    />
                  ))}
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Assessment Process */}
        <Box
          sx={{
            bgcolor: '#f7fafc',
            borderRadius: 4,
            p: 4,
            textAlign: 'center',
          }}
        >
          <Typography
            variant='h5'
            sx={{
              fontWeight: 600,
              color: '#2d3748',
              mb: 3,
            }}
          >
            How Our Assessments Work
          </Typography>

          <Grid container spacing={4} sx={{ mt: 2 }}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Box sx={{ mb: 3 }}>
                <Avatar
                  sx={{
                    bgcolor: '#6ec03aff',
                    width: 50,
                    height: 50,
                    mx: 'auto',
                    mb: 2,
                  }}
                >
                  1
                </Avatar>
                <Typography
                  variant='h6'
                  sx={{ fontWeight: 600, color: '#2d3748', mb: 1 }}
                >
                  Choose Your Domain
                </Typography>
                <Typography variant='body1' sx={{ color: '#4a5568' }}>
                  Select from 500+ assessment topics across multiple technology
                  domains
                </Typography>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Box sx={{ mb: 3 }}>
                <Avatar
                  sx={{
                    bgcolor: 'primary.main',
                    width: 50,
                    height: 50,
                    mx: 'auto',
                    mb: 2,
                  }}
                >
                  2
                </Avatar>
                <Typography
                  variant='h6'
                  sx={{ fontWeight: 600, color: '#2d3748', mb: 1 }}
                >
                  Secure Assessment
                </Typography>
                <Typography variant='body1' sx={{ color: '#4a5568' }}>
                  Complete assessments in our secure, monitored environment with
                  anti-cheating measures
                </Typography>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Box sx={{ mb: 3 }}>
                <Avatar
                  sx={{
                    bgcolor: 'secondary.main',
                    width: 50,
                    height: 50,
                    mx: 'auto',
                    mb: 2,
                  }}
                >
                  3
                </Avatar>
                <Typography
                  variant='h6'
                  sx={{ fontWeight: 600, color: '#2d3748', mb: 1 }}
                >
                  Get Verified
                </Typography>
                <Typography variant='body1' sx={{ color: '#4a5568' }}>
                  Receive detailed results and verified skill badges for your
                  profile
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Link href='/talent/assessments'>
            <Button
              variant='contained'
              size='large'
              startIcon={<Assessment />}
              sx={{
                mt: 4,
                background: `linear-gradient(45deg, ${theme.palette.secondary.main} 30%, #ffd1a6ff 90%)`,
                color: 'white',
                py: 2,
                px: 4,
                borderRadius: 3,
                fontSize: '1.1rem',
                fontWeight: 600,
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 35px rgba(102, 126, 234, 0.6)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Start Assessment
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
}
