'use client';

import { Box, useMediaQuery, useTheme, Grid } from '@mui/material';
import { useEffect, useState } from 'react';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import SideBar from '@/components/openings/SideBar';
import TopBar from '@/components/openings/TopBar';
import JobCard from '@/components/openings/JobCard';

// Mock data - Extended for pagination demo
const generateMockJobs = () => {
  const baseJobs = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Full-time',
      remote: 'Hybrid',
      salary: '$120,000 - $160,000',
      tags: ['React', 'TypeScript', 'Next.js'],
      posted: '2 days ago',
    },
    {
      id: 2,
      title: 'Product Manager',
      company: 'StartupXYZ',
      location: 'New York, NY',
      type: 'Full-time',
      remote: 'Remote',
      salary: '$130,000 - $180,000',
      tags: ['Strategy', 'Analytics', 'Agile'],
      posted: '1 week ago',
    },
    {
      id: 3,
      title: 'Backend Engineer',
      company: 'CloudTech Solutions',
      location: 'Austin, TX',
      type: 'Contract',
      remote: 'On-site',
      salary: '$90,000 - $130,000',
      tags: ['Python', 'AWS', 'Docker'],
      posted: '3 days ago',
    },
    {
      id: 4,
      title: 'UX Designer',
      company: 'DesignStudio',
      location: 'Los Angeles, CA',
      type: 'Full-time',
      remote: 'Hybrid',
      salary: '$100,000 - $140,000',
      tags: ['Figma', 'User Research', 'Prototyping'],
      posted: '5 days ago',
    },
    {
      id: 5,
      title: 'DevOps Engineer',
      company: 'CloudFirst',
      location: 'Seattle, WA',
      type: 'Full-time',
      remote: 'Remote',
      salary: '$110,000 - $150,000',
      tags: ['Kubernetes', 'Docker', 'CI/CD'],
      posted: '4 days ago',
    },
    {
      id: 6,
      title: 'Data Scientist',
      company: 'DataCorp',
      location: 'Boston, MA',
      type: 'Full-time',
      remote: 'Hybrid',
      salary: '$125,000 - $165,000',
      tags: ['Python', 'Machine Learning', 'SQL'],
      posted: '6 days ago',
    },
  ];

  // Duplicate and modify to create more jobs for pagination
  const extendedJobs = [];
  for (let i = 0; i < 5; i++) {
    baseJobs.forEach((job) => {
      extendedJobs.push({
        ...job,
        id: job.id + i * baseJobs.length,
        posted: `${Math.floor(Math.random() * 10) + 1} days ago`,
      });
    });
  }

  return extendedJobs;
};

export default function Openings() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const {
    session: { createCheckSession },
  } = useGlobalProvider();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [jobs] = useState(generateMockJobs());

  const filteredJobs = jobs;

  useEffect(() => {
    const checkSession = createCheckSession({
      isPublic: true,
      closable: true,
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!isMobile) setSidebarOpen(true);
  }, [isMobile]);

  return (
    <Box
      sx={{
        display: 'flex',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        position: 'relative',
      }}
    >
      <SideBar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <Box
        component='main'
        sx={{
          flexGrow: 1,
          px: 2,
          pb: 2,
          background: 'transparent',
          position: 'relative',
          zIndex: 1,
          transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
        }}
      >
        <TopBar
          jobs={filteredJobs}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        {/* Job List */}
        <Grid container spacing={2}>
          {filteredJobs.map((job) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={job.id}>
              <JobCard job={job} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
