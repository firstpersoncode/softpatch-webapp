'use client';

import {
  Box,
  Typography,
  Button,
  IconButton,
  Stack,
  useTheme,
  CircularProgress,
  Popover,
  ListItemButton,
  List,
  ListItemText,
  Alert,
  Collapse,
  Skeleton,
  LinearProgress,
} from '@mui/material';
import {
  AccountCircleOutlined,
  InfoOutlined,
  Close,
} from '@mui/icons-material';
import { useMemo, useState } from 'react';
import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import Link from 'next/link';
import Header from '@/app/components/Header';
import { DRAWER_WIDTH } from './SideBar';

export default function TopBar() {
  const theme = useTheme();
  const {
    session: {
      user,
      userQuery,
      setLoginModal,
      setForRole,
      setLoginModalHeader,
      setModalClosable,
    },
    opening: {
      jobs: { data: _, ...jobsQuery },
      jobsCount: { data: countOpenings = 0, ...countOpeningsQuery },
    },
  } = useGlobalProvider();

  const [_displayAlert, setDisplayAlert] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);

  const displayAlert = useMemo(() => {
    return userQuery.status !== 'pending' && _displayAlert && !user;
  }, [userQuery.status, _displayAlert, user]);

  return (
    <>
      <Box
        sx={{
          height: displayAlert ? '180px' : '120px',
          transition: 'height 0.3s ease',
        }}
      />
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 400,
          ml: { xs: 0, sm: `${DRAWER_WIDTH}px` },
          px: { xs: 0, sm: 2 },
        }}
      >
        <Box
          sx={{
            borderBottomLeftRadius: 25,
            borderBottomRightRadius: 25,
            boxShadow: '0 4px 18px rgba(0,0,0,0.15)',
            bgcolor: 'background.paper',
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
                onClick={() => setDisplayAlert(false)}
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
                  <Link href='/talent/profile'>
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

          {/* <Container maxWidth='lg'>
          <Header
            actions={
              <HeaderMenu
                menu={[
                  { label: 'Home', href: '/' },
                  { label: 'Help', href: '/resources' },
                  { label: 'Blog', href: '/resources/blog' },
                  { label: 'Case Studies', href: '/resources/case-studies' },
                ]}
              />
            }
          />
        </Container> */}

          <Box sx={{ px: 2 }}>
            <Header
              actions={
                <>
                  <Stack
                    direction='row'
                    alignItems='center'
                    spacing={2}
                    sx={{ mr: 2 }}
                  >
                    {countOpeningsQuery.isFetching ? (
                      <Skeleton width={100} />
                    ) : (
                      <Typography
                        variant='body2'
                        color='text.secondary'
                        sx={{ fontSize: { xs: '.7rem', sm: '.8rem' }, ml: 0 }}
                      >
                        {countOpenings} job{countOpenings !== 1 ? 's' : ''}{' '}
                        found
                      </Typography>
                    )}
                  </Stack>

                  {userQuery.status === 'pending' ? (
                    <CircularProgress size={24} />
                  ) : user ? (
                    <Link href={`/${user.entity_role}/home`}>
                      <IconButton size='small' color='primary'>
                        <AccountCircleOutlined />
                      </IconButton>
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
                                <Typography
                                  variant='h6'
                                  sx={{ fontWeight: 600 }}
                                >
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
                                <Typography
                                  variant='h6'
                                  sx={{ fontWeight: 600 }}
                                >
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
                </>
              }
            />
          </Box>
          {jobsQuery.isFetching && <LinearProgress />}
        </Box>
      </Box>
    </>
  );
}
