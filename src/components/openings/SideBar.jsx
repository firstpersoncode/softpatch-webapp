'use client';

import {
  Box,
  Drawer,
  Typography,
  TextField,
  Button,
  Chip,
  IconButton,
  Autocomplete,
  Stack,
  useMediaQuery,
  useTheme,
  InputAdornment,
} from '@mui/material';
import { Search as SearchIcon, Close } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import Logo from '@/components/Logo';
import Link from 'next/link';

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

export default function SideBar({ open, onClose }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [searchQuery, setSearchQuery] = useState('');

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

  // Reset page when filters change
  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <Drawer
      variant={isMobile ? 'temporary' : 'persistent'}
      anchor='left'
      open={open}
      onClose={onClose}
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
          onClick={onClose}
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
  );
}
