'use client';

import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Autocomplete,
  Stack,
  useMediaQuery,
  useTheme,
  InputAdornment,
  CircularProgress,
  CardActionArea,
  Popover,
  ListItemButton,
  List,
  ListItemText,
  Grid,
  Alert,
  Collapse,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Search as SearchIcon,
  LocationOn as LocationIcon,
  Work as WorkIcon,
  Schedule as ScheduleIcon,
  AccountCircleOutlined,
  Info,
  InfoOutlined,
  Close,
  Tune,
} from '@mui/icons-material';
import { useEffect, useMemo, useState } from 'react';
import Logo from '@/components/Logo';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import Link from 'next/link';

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

const frameworks = [
  'React',
  'Vue.js',
  'Angular',
  'Node.js',
  'Python',
  'Java',
  'TypeScript',
  'JavaScript',
  'Docker',
  'Kubernetes',
  'AWS',
  'Azure',
  'GCP',
  'MongoDB',
  'PostgreSQL',
  'MySQL',
  'Redis',
  'GraphQL',
  'REST API',
  'Microservices',
  'Git',
  'Jenkins',
  'CI/CD',
  'Figma',
  'Adobe XD',
  'Sketch',
  'Photoshop',
  'Machine Learning',
  'TensorFlow',
  'PyTorch',
  'Pandas',
  'NumPy',
  'SQL',
  'NoSQL',
  'Elasticsearch',
];

const locations = [
  'San Francisco, CA',
  'New York, NY',
  'Austin, TX',
  'Los Angeles, CA',
  'Seattle, WA',
  'Chicago, IL',
];
const workArrangements = [
  'Standard Hours',
  'Flexible Hours',
  '4-Day Week',
  'Compressed Hours',
];
const companySizes = [
  'Startup (1-50)',
  'Medium (51-200)',
  'Large (201-1000)',
  'Enterprise (1000+)',
];
const remoteOptions = ['On-site', 'Remote', 'Hybrid'];

const DRAWER_WIDTH = 320;

export default function Openings() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const {
    session: {
      user,
      userQuery,
      createCheckSession,
      setLoginModal,
      setForRole,
      setLoginModalHeader,
      setModalClosable,
    },
  } = useGlobalProvider();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [jobs] = useState(generateMockJobs());

  const [anchorEl, setAnchorEl] = useState(null);
  const [alert, setAlert] = useState(true);

  const displayAlert = useMemo(() => {
    return userQuery.status !== 'pending' && alert && !user;
  }, [userQuery.status, alert, user]);

  // Filters - Only Search and Frameworks now
  const [filters, setFilters] = useState({
    frameworks: [],
  });

  // Preferences
  const [preferences, setPreferences] = useState({
    preferredLocations: [],
    workSetup: [],
    arrangements: [],
    companySizes: [],
  });

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFrameworks =
      filters.frameworks.length === 0 ||
      filters.frameworks.some((framework) =>
        job.tags.some((tag) =>
          tag.toLowerCase().includes(framework.toLowerCase())
        )
      );

    return matchesSearch && matchesFrameworks;
  });

  // Reset page when filters change
  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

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
        height: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        position: 'relative',
      }}
    >
      <Drawer
        variant={isMobile ? 'temporary' : 'persistent'}
        anchor='left'
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)',
            backdropFilter: 'blur(20px)',
            borderRight: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          },
        }}
      >
        <Link href='/'>
          <Stack
            sx={{
              p: 3,
              borderBottom: '1px solid rgba(255,255,255,0.2)',
              direction: 'row',
              alignItems: 'center',
              spacing: 2,
              background:
                'linear-gradient(135deg, rgba(110, 143, 89, 0.1) 0%, rgba(90, 122, 71, 0.1) 100%)',
            }}
          >
            <Logo />
            <Typography
              variant='h5'
              sx={{
                fontWeight: 700,
                background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, #5A7A47 90%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: { xs: '1.2rem', sm: '1.5rem' },
              }}
            >
              Find Your Dream Job
            </Typography>
          </Stack>
        </Link>
        {isMobile && (
          <IconButton
            onClick={() => setSidebarOpen(false)}
            sx={{ position: 'absolute', top: 10, right: 10 }}
          >
            <Close />
          </IconButton>
        )}
        <Box
          sx={{
            p: 3,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Search */}
          <TextField
            fullWidth
            placeholder='Search jobs, companies, skills...'
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position='start'>
                  <SearchIcon sx={{ color: 'primary.main' }} />
                </InputAdornment>
              ),
            }}
            sx={{
              mb: 3,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                background: 'rgba(255,255,255,0.8)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(110, 143, 89, 0.2)',
                '&:hover': {
                  border: '1px solid rgba(110, 143, 89, 0.4)',
                },
                '&.Mui-focused': {
                  border: '2px solid',
                  borderColor: 'primary.main',
                  boxShadow: '0 0 20px rgba(110, 143, 89, 0.3)',
                },
              },
            }}
          />

          <Typography
            variant='subtitle1'
            sx={{
              fontWeight: 600,
              mb: 2,
              color: '#4a5568',
            }}
          >
            Job Preferences
          </Typography>

          <Stack spacing={2}>
            <Autocomplete
              multiple
              options={frameworks}
              value={filters.frameworks}
              onChange={(_, newValue) =>
                handleFiltersChange({ frameworks: newValue })
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  label='Select technologies you know'
                  size='small'
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      background: 'rgba(255,255,255,0.9)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(110, 143, 89, 0.2)',
                      '&:hover': {
                        border: '1px solid rgba(110, 143, 89, 0.4)',
                      },
                      '&.Mui-focused': {
                        border: '2px solid',
                        borderColor: 'primary.main',
                        boxShadow: '0 0 15px rgba(110, 143, 89, 0.2)',
                      },
                    },
                  }}
                />
              )}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    {...getTagProps({ index })}
                    key={option}
                    label={option}
                    size='small'
                    sx={{
                      bgcolor: 'primary.main',
                      color: 'white',
                      fontWeight: 500,
                      '& .MuiChip-deleteIcon': {
                        color: 'rgba(255,255,255,0.8)',
                        '&:hover': {
                          color: 'white',
                        },
                      },
                    }}
                  />
                ))
              }
            />

            <Autocomplete
              multiple
              options={locations}
              value={preferences.preferredLocations}
              onChange={(_, newValue) =>
                setPreferences((prev) => ({
                  ...prev,
                  preferredLocations: newValue,
                }))
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  label='Preferred Locations'
                  size='small'
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      background: 'rgba(255,255,255,0.9)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(102, 126, 234, 0.2)',
                    },
                  }}
                />
              )}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    {...getTagProps({ index })}
                    key={option}
                    label={option}
                    size='small'
                    sx={{
                      background:
                        'linear-gradient(45deg, #FF6B6B 30%, #4ECDC4 90%)',
                      color: 'white',
                      fontWeight: 500,
                    }}
                  />
                ))
              }
            />

            <Autocomplete
              multiple
              options={remoteOptions}
              value={preferences.workSetup}
              onChange={(_, newValue) =>
                setPreferences((prev) => ({ ...prev, workSetup: newValue }))
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  label='Work Setup'
                  size='small'
                  sx={{ bgcolor: 'background.paper' }}
                />
              )}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    {...getTagProps({ index })}
                    key={option}
                    label={option}
                    size='small'
                  />
                ))
              }
            />

            <Autocomplete
              multiple
              options={workArrangements}
              value={preferences.arrangements}
              onChange={(_, newValue) =>
                setPreferences((prev) => ({ ...prev, arrangements: newValue }))
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  label='Work Arrangements'
                  size='small'
                  sx={{ bgcolor: 'background.paper' }}
                />
              )}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    {...getTagProps({ index })}
                    key={option}
                    label={option}
                    size='small'
                  />
                ))
              }
            />

            <Autocomplete
              multiple
              options={companySizes}
              value={preferences.companySizes}
              onChange={(_, newValue) =>
                setPreferences((prev) => ({ ...prev, companySizes: newValue }))
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  label='Company Size'
                  size='small'
                  sx={{ bgcolor: 'background.paper' }}
                />
              )}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    {...getTagProps({ index })}
                    key={option}
                    label={option}
                    size='small'
                  />
                ))
              }
            />
          </Stack>

          {/* Clear Filters */}
          {filters.frameworks.length > 0 && (
            <Button
              variant='text'
              onClick={() => handleFiltersChange({ frameworks: [] })}
              sx={{
                mt: 3,
                alignSelf: 'flex-start',
                color: 'primary.main',
                '&:hover': {
                  backgroundColor: 'rgba(110, 143, 89, 0.1)',
                },
              }}
            >
              Clear All Filters
            </Button>
          )}
        </Box>
      </Drawer>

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
          maxHeight: '100vh',
          overflowY: 'auto',
        }}
      >
        <Box
          sx={{
            position: 'sticky',
            top: 0,
            bgcolor: 'background.paper',
            zIndex: 400,
            borderBottomLeftRadius: 25,
            borderBottomRightRadius: 25,
            boxShadow: '0 4px 18px rgba(0,0,0,0.15)',
            mb: 2,
            mx: { xs: -2, sm: 0 },
          }}
        >
          <Collapse in={displayAlert}>
            <Alert
              severity='info'
              icon={false}
              sx={{
                borderRadius: 0,
                display: 'block',
                position: 'relative',
              }}
            >
              <IconButton
                onClick={() => setAlert(false)}
                size='small'
                sx={{ position: 'absolute', right: '18px', top: 5 }}
              >
                <Close />
              </IconButton>
              <Stack
                direction='row'
                spacing={1}
                sx={{
                  justifyContent: { xs: 'flex-start', sm: 'center' },
                }}
              >
                <InfoOutlined sx={{ color: 'info.main' }} />
                <Typography>
                  <Link href='/talent'>
                    <Typography
                      component='span'
                      sx={{
                        color: 'info.main',
                        textDecoration: 'underline',
                        fontSize: { xs: '.8rem', sm: '1rem' },
                      }}
                    >
                      Create your profile
                    </Typography>
                  </Link>{' '}
                  <Typography
                    component='span'
                    sx={{
                      fontSize: { xs: '.8rem', sm: '1rem' },
                    }}
                  >
                    to get personalized job recommendations and alerts!
                  </Typography>
                </Typography>
              </Stack>
            </Alert>
          </Collapse>

          <Box
            sx={{
              justifyContent: 'space-between',
              py: 2,
              px: 2,
              position: 'relative',
              display: 'flex',
              alignItems: 'flex-end',
              gap: 2,
            }}
          >
            <Stack direction='row' alignItems='center' spacing={2}>
              {isMobile && (
                <IconButton
                  color='inherit'
                  onClick={() => setSidebarOpen(true)}
                >
                  <Tune />
                </IconButton>
              )}

              <Typography
                variant='body2'
                color='text.secondary'
                sx={{ fontSize: { xs: '.7rem', sm: '.8rem' }, ml: 0 }}
              >
                {filteredJobs.length} jobs found
              </Typography>
            </Stack>

            {userQuery.status === 'pending' ? (
              <CircularProgress size={24} />
            ) : user ? (
              <Link href={`/${user.entity_role}`}>
                <Stack direction='row' alignItems='center' spacing={1}>
                  <IconButton size='small' color='primary'>
                    <AccountCircleOutlined />
                  </IconButton>
                  <Typography variant='body2' sx={{ fontSize: '.65rem' }}>
                    {user.email}
                  </Typography>
                </Stack>
              </Link>
            ) : (
              <>
                <Stack direction='row' alignItems='center' spacing={1}>
                  <Button
                    variant='contained'
                    sx={{
                      textTransform: 'none',
                      py: 1,
                      px: { xs: 2, sm: 4 },
                      borderRadius: 2,
                      fontSize: { xs: '.7rem', sm: '1rem' },
                      fontWeight: 600,

                      background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, #5A7A47 90%)`,
                      boxShadow: '0 4px 20px rgba(110, 143, 89, 0.4)',
                      '&:hover': {
                        boxShadow: '0 6px 25px rgba(110, 143, 89, 0.6)',
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s ease-in-out',
                    }}
                    size='small'
                    onClick={(e) => {
                      setAnchorEl(e.currentTarget);
                    }}
                  >
                    Sign In
                  </Button>
                  {/* <Button
                  variant='contained'
                  sx={{
                    textTransform: 'none',
                    py: 1,
                    px: { xs: 2, sm: 4 },
                    borderRadius: 2,
                    fontSize: { xs: '.7rem', sm: '1rem' },
                    fontWeight: 600,
                  }}
                  size='small'
                  onClick={(e) => {
                    setAuthType('sign-up');
                    setAnchorEl(e.currentTarget);
                  }}
                >
                  Sign Up
                </Button> */}
                </Stack>

                <Popover
                  open={Boolean(anchorEl)}
                  anchorEl={anchorEl}
                  onClose={() => {
                    setAnchorEl(null);
                  }}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                  }}
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'left',
                  }}
                >
                  <List>
                    <ListItemButton
                      onClick={() => {
                        setAnchorEl(null);
                        setForRole('talent');
                        setLoginModalHeader({
                          title: 'Hi There!',
                          content:
                            'Sign in to explore exciting job opportunities.',
                        });
                        setModalClosable(true);
                        setLoginModal(true);
                      }}
                    >
                      <ListItemText
                        primary={
                          <Typography variant='h6' sx={{ fontWeight: 600 }}>
                            Talent
                          </Typography>
                        }
                        secondary='Looking for a job?'
                      />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() => {
                        setAnchorEl(null);
                        setForRole('recruiter');
                        setLoginModalHeader({
                          title: 'Welcome!',
                          content:
                            'Sign in to find the best talents for your company.',
                        });
                        setModalClosable(true);
                        setLoginModal(true);
                      }}
                    >
                      <ListItemText
                        primary={
                          <Typography variant='h6' sx={{ fontWeight: 600 }}>
                            Recruiter
                          </Typography>
                        }
                        secondary='Looking for talents?'
                      />
                    </ListItemButton>
                  </List>
                </Popover>
              </>
            )}
          </Box>
        </Box>

        {/* Job List */}
        <Box sx={{ minHeight: 'calc(100vh - 200px)' }}>
          <Grid container spacing={2}>
            {filteredJobs.map((job) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={job.id}>
                <Card
                  sx={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: 3,
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                    overflow: 'hidden',
                    position: 'relative',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '4px',
                      background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, #5A7A47 100%)`,
                    },
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                      '&::before': {
                        height: '6px',
                      },
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    },
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  <CardActionArea onClick={() => {}} sx={{ p: 0 }}>
                    <CardContent sx={{ p: 2 }}>
                      <Box sx={{ mb: 2 }}>
                        <Typography
                          variant='h5'
                          sx={{
                            fontWeight: 700,
                            mb: 1,
                            color: '#2d3748',
                            fontSize: '1.25rem',
                          }}
                        >
                          {job.title}
                        </Typography>
                        <Typography
                          variant='h6'
                          sx={{
                            fontWeight: 600,
                            background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, #5A7A47 90%)`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            fontSize: '.9rem',
                          }}
                        >
                          {job.company}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: 0.5,
                          mb: 1,
                          p: 1,
                          borderRadius: 2,
                          backgroundColor: 'rgba(102, 126, 234, 0.05)',
                          border: '1px solid rgba(102, 126, 234, 0.1)',
                        }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            px: 2,
                            py: 0.5,
                            borderRadius: 2,
                            backgroundColor: 'rgba(255, 255, 255, 0.8)',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                          }}
                        >
                          <LocationIcon
                            fontSize='small'
                            sx={{ color: 'primary.main' }}
                          />
                          <Typography
                            variant='body2'
                            sx={{
                              fontWeight: 500,
                              color: '#4a5568',
                              fontSize: '.65rem',
                            }}
                          >
                            {job.location}
                          </Typography>
                        </Box>

                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            px: 2,
                            py: 0.5,
                            borderRadius: 2,
                            backgroundColor: 'rgba(255, 255, 255, 0.8)',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                          }}
                        >
                          <WorkIcon
                            fontSize='small'
                            sx={{ color: 'primary.main' }}
                          />
                          <Typography
                            variant='body2'
                            sx={{
                              fontWeight: 500,
                              color: '#4a5568',
                              fontSize: '.65rem',
                            }}
                          >
                            {job.type}
                          </Typography>
                        </Box>

                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            px: 2,
                            py: 0.5,
                            borderRadius: 2,
                            backgroundColor: 'rgba(255, 255, 255, 0.8)',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                          }}
                        >
                          <ScheduleIcon
                            fontSize='small'
                            sx={{ color: 'primary.main' }}
                          />
                          <Typography
                            variant='body2'
                            sx={{
                              fontWeight: 500,
                              color: '#4a5568',
                              fontSize: '.65rem',
                            }}
                          >
                            {job.remote}
                          </Typography>
                        </Box>
                      </Box>

                      <Typography
                        variant='h6'
                        sx={{
                          fontWeight: 700,
                          mb: 1,
                          fontSize: '.75rem',
                          color: '#2d3748',
                          px: 3,
                          py: 1,
                          borderRadius: 2,
                          background:
                            'linear-gradient(135deg, rgba(110, 143, 89, 0.1) 0%, rgba(90, 122, 71, 0.1) 100%)',
                          border: '2px solid rgba(110, 143, 89, 0.2)',
                          display: 'inline-block',
                        }}
                      >
                        {job.salary}
                      </Typography>

                      <Box
                        sx={{
                          mb: 2,
                          display: 'flex',
                          gap: 0.5,
                          flexWrap: 'wrap',
                        }}
                      >
                        {job.tags.map((tag, index) => (
                          <Chip
                            key={index}
                            label={tag}
                            size='medium'
                            variant='outlined'
                            sx={{
                              borderColor: 'primary.main',
                              color: 'primary.main',
                              fontWeight: 600,
                              fontSize: '.65rem',
                              height: 32,
                              borderRadius: 2,
                              '&:hover': {
                                transform: 'scale(1.05)',
                                transition: 'transform 0.2s ease-in-out',
                              },
                              m: 0,
                            }}
                          />
                        ))}
                      </Box>

                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          pt: 2,
                          borderTop: '1px solid rgba(102, 126, 234, 0.1)',
                        }}
                      >
                        <Typography
                          variant='body2'
                          sx={{
                            color: '#718096',
                            fontWeight: 500,
                            fontSize: '.6rem',
                          }}
                        >
                          Posted {job.posted}
                        </Typography>

                        <Button
                          component='span'
                          variant='outlined'
                          size='large'
                          sx={{
                            textTransform: 'none',
                            fontWeight: 600,
                            px: 2,
                            py: 1,
                            borderRadius: 2,
                            boxShadow: '0 4px 20px rgba(110, 143, 89, 0.4)',
                            '&:hover': {
                              color: 'white',
                              background:
                                'linear-gradient(45deg, #5A7A47 30%, #4A6B39 90%)',
                              boxShadow: '0 6px 25px rgba(110, 143, 89, 0.6)',
                              transform: 'translateY(-2px)',
                            },
                            transition: 'all 0.3s ease-in-out',
                            fontSize: '.8rem',
                          }}
                        >
                          View Details
                        </Button>
                      </Box>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}
