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
import { Search as SearchIcon, Close, Tune } from '@mui/icons-material';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Logo from '@/components/Logo';
import Link from 'next/link';
import { COUNTRIES } from '@/utils/countries';
import FrameworkSelect from '../FrameworkSelect';
import { JOB_ARRANGEMENTS, WORK_SETUP } from '@/utils/constants';
import debounce from 'lodash.debounce';
import { useGlobalProvider } from '@/providers/GlobalProvider';

const DRAWER_WIDTH = 320;

export default function SideBar() {
  const {
    displayAlert: _displayAlert,
    opening: { filters, setFilters },
    session: { user, userQuery },
  } = useGlobalProvider();
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [searchQuery, setSearchQuery] = useState('');

  const displayAlert = useMemo(() => {
    return userQuery.status !== 'pending' && _displayAlert && !user;
  }, [userQuery.status, _displayAlert, user]);

  const onFilterChange = useCallback(
    (name, value) => {
      setFilters({
        [name]: value,
        page: 1,
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setFilters]
  );

  const handleFilterBySearch = useCallback(
    (search) =>
      debounce(() => {
        if (search) onFilterChange('search', search);
      }, 500),
    [onFilterChange]
  );

  useEffect(() => {
    const debouncedFilter = handleFilterBySearch(searchQuery);
    debouncedFilter();
    return () => {
      debouncedFilter.cancel();
    };
  }, [searchQuery, handleFilterBySearch]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!isMobile) setOpen(true);
  }, [isMobile]);

  return (
    <>
      {isMobile && !open && (
        <IconButton
          sx={{
            position: 'fixed',
            top: displayAlert ? "calc(76px + 16px)" : 16,
            left: 16,
            zIndex: theme.zIndex.drawer + 1,
            transition: '.3s all ease-in-out',
          }}
          color='inherit'
          onClick={() => setOpen(true)}
        >
          <Tune />
        </IconButton>
      )}

      <Drawer
        variant={isMobile ? 'temporary' : 'persistent'}
        anchor='left'
        open={open}
        onClose={() => setOpen(false)}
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
            onClick={() => setOpen(false)}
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
              endAdornment: searchQuery && (
                <InputAdornment position='end'>
                  <IconButton
                    size='small'
                    onClick={() => {
                      setSearchQuery('');
                      onFilterChange('search', '');
                    }}
                    sx={{ color: 'primary.main' }}
                  >
                    <Close fontSize='small' />
                  </IconButton>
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
            <FrameworkSelect
              multiple
              value={filters.frameworks}
              limitTags={3}
              onChange={(_, v) => onFilterChange('frameworks', v)}
              placeholder='Select technologies you know'
            />

            <Autocomplete
              multiple
              options={COUNTRIES}
              limitTags={3}
              value={filters.location}
              onChange={(_, v) => onFilterChange('location', v)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder='Preferred Locations'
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
                    key={option.label}
                    label={option.label}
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
              options={WORK_SETUP}
              value={filters.work_setup}
              limitTags={3}
              onChange={(_, v) => onFilterChange('work_setup', v)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder='Work Setup'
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
              limitTags={3}
              options={JOB_ARRANGEMENTS}
              value={filters.job_arrangement}
              onChange={(_, v) => onFilterChange('job_arrangement', v)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder='Work Arrangements'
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
        </Box>
      </Drawer>
    </>
  );
}
