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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Autocomplete,
  FormControl,
  InputLabel,
  Stack,
  Divider,
  useMediaQuery,
  useTheme,
  Paper,
  InputAdornment,
  Badge,
  Pagination,
  Container,
  CircularProgress,
  CardActionArea,
  Popover,
  ListItemButton,
  List,
  ListItemText,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  Search as SearchIcon,
  Tune as TuneIcon,
  LocationOn as LocationIcon,
  Work as WorkIcon,
  Schedule as ScheduleIcon,
  BusinessCenter as BusinessCenterIcon,
  AccountCircleOutlined,
} from '@mui/icons-material';
import { useEffect, useState } from 'react';
import Logo from '@/components/Logo';
import { useSession } from '@/providers/SessionProvider';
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

const JOBS_PER_PAGE = 6;

export default function Home() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const {
    user,
    userQuery,
    createCheckSession,
    setLoginModal,
    setModalMode,
    setForRole,
    setLoginModalHeader,
  } = useSession();

  const [sidebarOpen, setSidebarOpen] = useState(true); // Always open on desktop, controlled by drawer variant
  const [searchQuery, setSearchQuery] = useState('');
  const [jobs] = useState(generateMockJobs());
  const [currentPage, setCurrentPage] = useState(1);

  const [anchorEl, setAnchorEl] = useState(null);
  const [authType, setAuthType] = useState(null);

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

  // Pagination logic
  const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE);
  const startIndex = (currentPage - 1) * JOBS_PER_PAGE;
  const paginatedJobs = filteredJobs.slice(
    startIndex,
    startIndex + JOBS_PER_PAGE
  );

  // Reset page when filters change
  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const sidebarContent = (
    <Box
      sx={{
        p: 2,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'grey.50',
      }}
    >
      {/* Filters */}
      <Divider sx={{ mb: 1 }} textAlign='left'>
        <Typography variant='h6' sx={{ fontWeight: 600 }}>
          Filters
        </Typography>
      </Divider>

      {/* Search */}
      <TextField
        fullWidth
        placeholder='Search jobs...'
        value={searchQuery}
        onChange={(e) => {
          setSearchQuery(e.target.value);
          setCurrentPage(1); // Reset page when searching
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position='start'>
              <SearchIcon color='action' />
            </InputAdornment>
          ),
        }}
        sx={{ mb: 3, bgcolor: 'background.paper' }}
      />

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
              label='Frameworks & Technologies'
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

        {/* Preferences Section */}
        <Divider sx={{ mt: 3, mb: 1 }} textAlign='left'>
          <Typography variant='subtitle2' sx={{ fontWeight: 600 }}>
            Preferences
          </Typography>
        </Divider>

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
          sx={{ mt: 2, alignSelf: 'flex-start' }}
        >
          Clear Filters
        </Button>
      )}
    </Box>
  );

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

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      {/* AppBar for mobile */}
      {isMobile && (
        <AppBar position='fixed' sx={{ zIndex: theme.zIndex.drawer + 1 }}>
          <Toolbar>
            <IconButton
              color='inherit'
              edge='start'
              onClick={() => setSidebarOpen(true)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Stack direction='row' alignItems='center' spacing={2}>
              <Logo />
              <Typography variant='h2' sx={{ fontSize: '1rem' }}>
                Job Openings
              </Typography>
            </Stack>
          </Toolbar>
        </AppBar>
      )}

      <Drawer
        variant={isMobile ? 'temporary' : 'persistent'}
        anchor='left'
        open={!isMobile || sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            ...(isMobile && {
              mt: 8,
              height: 'calc(100% - 64px)',
            }),
          },
        }}
      >
        {!isMobile && (
          <Stack
            sx={{
              p: 2,
              borderBottom: 1,
              borderColor: 'divider',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Logo />
            <Typography variant='h2' sx={{ fontSize: '1rem' }}>
              Job Openings
            </Typography>
          </Stack>
        )}
        {sidebarContent}
      </Drawer>

      {/* Main Content */}
      <Box
        component='main'
        sx={{
          flexGrow: 1,
          p: 0,
          ...(isMobile && { mt: 8 }),
          ...(!isMobile && sidebarOpen && { ml: 0 }),
          transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          maxHeight: '100vh',
          overflowY: 'auto',
        }}
      >
        <Container maxWidth='md'>
          <Box
            sx={{
              py: 3,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 2,
              position: 'sticky',
              top: 0,
              bgcolor: 'background.paper',
              zIndex: 400,
            }}
          >
            <Typography
              variant='body2'
              color='text.secondary'
              sx={{ fontSize: { xs: '.7rem', sm: '.8rem' } }}
            >
              {filteredJobs.length} jobs found • Page {currentPage} of{' '}
              {totalPages}
            </Typography>

            {userQuery.isFetching ? (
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
                    variant='outlined'
                    sx={{ textTransform: 'none' }}
                    size='small'
                    onClick={(e) => {
                      setAuthType('sign-in');
                      setAnchorEl(e.currentTarget);
                    }}
                  >
                    Sign In
                  </Button>
                  <Button
                    variant='contained'
                    sx={{ textTransform: 'none' }}
                    size='small'
                    onClick={(e) => {
                      setAuthType('sign-up');
                      setAnchorEl(e.currentTarget);
                    }}
                  >
                    Sign Up
                  </Button>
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
                        setLoginModalHeader(null);
                        setModalMode(authType);
                        setLoginModal(true);
                      }}
                    >
                      <ListItemText
                        primary='Talent'
                        secondary='Looking for a job?'
                      />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() => {
                        setAnchorEl(null);
                        setForRole('recruiter');
                        setLoginModalHeader(null);
                        setModalMode(authType);
                        setLoginModal(true);
                      }}
                    >
                      <ListItemText
                        primary='Recruiter'
                        secondary='Looking for talents?'
                      />
                    </ListItemButton>
                  </List>
                </Popover>
              </>
            )}
          </Box>

          {/* Job List */}
          <Box sx={{ minHeight: 'calc(100vh - 200px)' }}>
            <Stack spacing={2}>
              {paginatedJobs.map((job) => (
                <Card
                  key={job.id}
                  sx={{
                    '&:hover': {
                      boxShadow: 4,
                      transform: 'translateY(-2px)',
                      transition: 'all 0.2s ease-in-out',
                    },
                    transition: 'all 0.2s ease-in-out',
                  }}
                >
                  <CardActionArea onClick={() => {}}>
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ mb: 2 }}>
                        <Typography
                          variant='h6'
                          sx={{ fontWeight: 600, mb: 0.5 }}
                        >
                          {job.title}
                        </Typography>
                        <Typography
                          variant='body1'
                          color='primary'
                          sx={{ fontWeight: 500 }}
                        >
                          {job.company}
                        </Typography>
                      </Box>

                      <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={2}
                        sx={{ mb: 2 }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                          }}
                        >
                          <LocationIcon fontSize='small' color='action' />
                          <Typography variant='body2' color='text.secondary'>
                            {job.location}
                          </Typography>
                        </Box>

                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                          }}
                        >
                          <WorkIcon fontSize='small' color='action' />
                          <Typography variant='body2' color='text.secondary'>
                            {job.type}
                          </Typography>
                        </Box>

                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                          }}
                        >
                          <ScheduleIcon fontSize='small' color='action' />
                          <Typography variant='body2' color='text.secondary'>
                            {job.remote}
                          </Typography>
                        </Box>
                      </Stack>

                      <Typography
                        variant='body1'
                        sx={{ fontWeight: 600, mb: 1 }}
                      >
                        {job.salary}
                      </Typography>

                      <Box
                        sx={{
                          display: 'flex',
                          gap: 1,
                          flexWrap: 'wrap',
                          mb: 2,
                        }}
                      >
                        {job.tags.map((tag) => (
                          <Chip
                            key={tag}
                            label={tag}
                            size='small'
                            variant='outlined'
                          />
                        ))}
                      </Box>

                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <Typography variant='caption' color='text.secondary'>
                          Posted {job.posted}
                        </Typography>

                        <Typography>View Details</Typography>
                      </Box>
                    </CardContent>
                  </CardActionArea>
                </Card>
              ))}
            </Stack>

            {/* Pagination */}
            {totalPages > 1 && (
              <Box
                sx={{ display: 'flex', justifyContent: 'center', mt: 4, mb: 2 }}
              >
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(_, page) => setCurrentPage(page)}
                  color='primary'
                  size={isMobile ? 'small' : 'medium'}
                  showFirstButton
                  showLastButton
                />
              </Box>
            )}
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
