'use client';

import {
  AccountCircleOutlined,
  Logout,
  WorkOutline,
  Menu as MenuIcon,
  Work,
  ArrowDropDown,
  BadgeOutlined,
  FolderCopyOutlined,
  HotelClass,
  Info,
} from '@mui/icons-material';
import {
  Box,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  useTheme,
  IconButton,
  Drawer,
  CircularProgress,
  Stack,
  Popover,
  Divider,
} from '@mui/material';
import Link from 'next/link';
import { useState } from 'react';
import { useTalentProvider } from '@/providers/talent/TalentProvider';
import { signOut } from '@/services/session';
import { usePathname, useRouter } from 'next/navigation';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useQueryClient } from '@tanstack/react-query';

export default function HomeMenu() {
  const queryClient = useQueryClient();
  const {
    session: { setUser, setForRole },
  } = useGlobalProvider();
  const {
    entity: { query: entityQuery, data: entity },
  } = useTalentProvider();
  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuRef, setProfileMenuRef] = useState(null);
  const router = useRouter();

  const smallScreen = isTablet || isMobile;
  const isActive = (path) =>
    path === 'home'
      ? pathname === '/talent'
      : pathname.split('/').includes(path);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const accountNavigations = (
    <>
      <ListItem
        disablePadding
        sx={{
          borderRadius: '8px',
          overflow: 'hidden',
        }}
      >
        <ListItemButton
          disabled={!entity || entityQuery.status === 'pending'}
          LinkComponent={Link}
          href='/talent/profile'
          sx={{
            borderRadius: '8px',
            backgroundColor:
              isActive('profile') &&
              !isActive('experiences') &&
              !isActive('projects') &&
              !isActive('skills')
                ? 'primary.lighter'
                : 'transparent',
            '&:hover': {
              backgroundColor:
                isActive('profile') &&
                !isActive('experiences') &&
                !isActive('projects') &&
                !isActive('skills')
                  ? 'primary.lighter'
                  : 'grey.100',
            },
          }}
          onClick={
            smallScreen
              ? () => {
                  handleDrawerToggle();
                  setProfileMenuRef(null);
                }
              : undefined
          }
        >
          <ListItemIcon sx={{ minWidth: 40 }}>
            {entityQuery.status === 'pending' ? (
              <CircularProgress size={15} />
            ) : (
              <Info
                fontSize='small'
                sx={{
                  width: 16,
                  height: 16,
                  color:
                    isActive('profile') &&
                    !isActive('experiences') &&
                    !isActive('projects') &&
                    !isActive('skills')
                      ? 'primary.main'
                      : 'text.secondary',
                }}
              />
            )}
          </ListItemIcon>
          <ListItemText
            primary='Basic Info'
            primaryTypographyProps={{
              fontWeight:
                isActive('profile') &&
                !isActive('experiences') &&
                !isActive('projects') &&
                !isActive('skills')
                  ? 600
                  : 500,
              fontSize: '0.8rem',
              color:
                isActive('profile') &&
                !isActive('experiences') &&
                !isActive('projects') &&
                !isActive('skills')
                  ? 'primary.main'
                  : 'text.primary',
            }}
          />
        </ListItemButton>
      </ListItem>
      <ListItem
        disablePadding
        sx={{
          borderRadius: '8px',
          overflow: 'hidden',
        }}
      >
        <ListItemButton
          disabled={!entity || entityQuery.status === 'pending'}
          LinkComponent={Link}
          href='/talent/profile/experiences'
          sx={{
            borderRadius: '8px',
            backgroundColor: isActive('experiences')
              ? 'primary.lighter'
              : 'transparent',
            '&:hover': {
              backgroundColor: isActive('experiences')
                ? 'primary.lighter'
                : 'grey.100',
            },
          }}
          onClick={
            smallScreen
              ? () => {
                  handleDrawerToggle();
                  setProfileMenuRef(null);
                }
              : undefined
          }
        >
          <ListItemIcon sx={{ minWidth: 40 }}>
            {entityQuery.status === 'pending' ? (
              <CircularProgress size={15} />
            ) : (
              <BadgeOutlined
                fontSize='small'
                sx={{
                  width: 16,
                  height: 16,
                  color: isActive('experiences')
                    ? 'primary.main'
                    : 'text.secondary',
                }}
              />
            )}
          </ListItemIcon>
          <ListItemText
            primary='Experiences'
            primaryTypographyProps={{
              fontWeight: isActive('experiences') ? 600 : 500,
              fontSize: '0.8rem',
              color: isActive('experiences') ? 'primary.main' : 'text.primary',
            }}
          />
        </ListItemButton>
      </ListItem>
      <ListItem
        disablePadding
        sx={{
          borderRadius: '8px',
          overflow: 'hidden',
        }}
      >
        <ListItemButton
          disabled={!entity || entityQuery.status === 'pending'}
          LinkComponent={Link}
          href='/talent/profile/projects'
          sx={{
            borderRadius: '8px',
            backgroundColor: isActive('projects')
              ? 'primary.lighter'
              : 'transparent',
            '&:hover': {
              backgroundColor: isActive('projects')
                ? 'primary.lighter'
                : 'grey.100',
            },
          }}
          onClick={
            smallScreen
              ? () => {
                  handleDrawerToggle();
                  setProfileMenuRef(null);
                }
              : undefined
          }
        >
          <ListItemIcon sx={{ minWidth: 40 }}>
            {entityQuery.status === 'pending' ? (
              <CircularProgress size={15} />
            ) : (
              <FolderCopyOutlined
                fontSize='small'
                sx={{
                  width: 16,
                  height: 16,
                  color: isActive('projects')
                    ? 'primary.main'
                    : 'text.secondary',
                }}
              />
            )}
          </ListItemIcon>
          <ListItemText
            primary='Projects'
            primaryTypographyProps={{
              fontWeight: isActive('projects') ? 600 : 500,
              fontSize: '0.8rem',
              color: isActive('projects') ? 'primary.main' : 'text.primary',
            }}
          />
        </ListItemButton>
      </ListItem>
      <ListItem
        disablePadding
        sx={{
          borderRadius: '8px',
          overflow: 'hidden',
        }}
      >
        <ListItemButton
          disabled={!entity || entityQuery.status === 'pending'}
          LinkComponent={Link}
          href='/talent/profile/skills'
          sx={{
            borderRadius: '8px',
            backgroundColor: isActive('skills')
              ? 'primary.lighter'
              : 'transparent',
            '&:hover': {
              backgroundColor: isActive('skills')
                ? 'primary.lighter'
                : 'grey.100',
            },
          }}
          onClick={
            smallScreen
              ? () => {
                  handleDrawerToggle();
                  setProfileMenuRef(null);
                }
              : undefined
          }
        >
          <ListItemIcon sx={{ minWidth: 40 }}>
            {entityQuery.status === 'pending' ? (
              <CircularProgress size={15} />
            ) : (
              <HotelClass
                fontSize='small'
                sx={{
                  width: 16,
                  height: 16,
                  color: isActive('skills') ? 'primary.main' : 'text.secondary',
                }}
              />
            )}
          </ListItemIcon>
          <ListItemText
            primary='Skills'
            primaryTypographyProps={{
              fontWeight: isActive('skills') ? 600 : 500,
              fontSize: '0.8rem',
              color: isActive('skills') ? 'primary.main' : 'text.primary',
            }}
          />
        </ListItemButton>
      </ListItem>
    </>
  );

  const navigationContent = (
    <Stack
      sx={{
        flexDirection: { xs: 'column', sm: 'row' },
      }}
    >
      <ListItem
        disablePadding
        sx={{
          mb: 1,
          borderRadius: '8px',
          overflow: 'hidden',
        }}
      >
        <ListItemButton
          LinkComponent={Link}
          href='/openings'
          sx={{
            py: 1.2,
            borderRadius: '8px',
            backgroundColor: isActive('openings')
              ? 'primary.lighter'
              : 'transparent',
            '&:hover': {
              backgroundColor: isActive('openings')
                ? 'primary.lighter'
                : 'grey.100',
            },
          }}
          onClick={smallScreen ? handleDrawerToggle : undefined}
        >
          <ListItemIcon sx={{ minWidth: 25 }}>
            <WorkOutline
              fontSize='small'
              sx={{
                color: isActive('applications')
                  ? 'primary.main'
                  : 'text.secondary',
              }}
            />
          </ListItemIcon>
          <ListItemText
            primary='Openings'
            primaryTypographyProps={{
              fontWeight: isActive('openings') ? 600 : 500,
              fontSize: '0.875rem',
              color: isActive('openings') ? 'primary.main' : 'text.primary',
            }}
          />
        </ListItemButton>
      </ListItem>

      <ListItem
        disablePadding
        sx={{
          mb: 1,
          borderRadius: '8px',
          overflow: 'hidden',
          order: { xs: 1, sm: 0 },
        }}
      >
        <ListItemButton
          disabled={!entity || entityQuery.status === 'pending'}
          LinkComponent={Link}
          href='/talent/applications'
          sx={{
            py: 1.2,
            borderRadius: '8px',
            backgroundColor: isActive('applications')
              ? 'primary.lighter'
              : 'transparent',
            '&:hover': {
              backgroundColor: isActive('applications')
                ? 'primary.lighter'
                : 'grey.100',
            },
          }}
          onClick={smallScreen ? handleDrawerToggle : undefined}
        >
          <ListItemIcon sx={{ minWidth: 25 }}>
            {entityQuery.status === 'pending' ? (
              <CircularProgress size={20} />
            ) : (
              <Work
                fontSize='small'
                sx={{
                  color: isActive('applications')
                    ? 'primary.main'
                    : 'text.secondary',
                }}
              />
            )}
          </ListItemIcon>
          <ListItemText
            primary='Applications'
            primaryTypographyProps={{
              fontWeight: isActive('applications') ? 600 : 500,
              fontSize: '0.875rem',
              color: isActive('applications') ? 'primary.main' : 'text.primary',
            }}
          />
        </ListItemButton>
      </ListItem>

      <ListItem
        disablePadding
        sx={{
          mb: 1,
          borderRadius: '8px',
          overflow: 'hidden',
          // order: { xs: 0, sm: 1 },
          display: { xs: 'none', sm: 'block' },
        }}
      >
        <ListItemButton
          disabled={!entity || entityQuery.status === 'pending'}
          // LinkComponent={Link}
          // href='/talent/profile'
          // onClick={null}
          sx={{
            py: 1.2,
            borderRadius: '8px',
            backgroundColor: isActive('profile')
              ? 'primary.lighter'
              : 'transparent',
            '&:hover': {
              backgroundColor: isActive('profile')
                ? 'primary.lighter'
                : 'grey.100',
            },
          }}
          onClick={(e) => {
            setProfileMenuRef((v) => (v ? null : e.currentTarget));
          }}
        >
          <ListItemIcon sx={{ minWidth: 25 }}>
            {entityQuery.status === 'pending' ? (
              <CircularProgress size={20} />
            ) : (
              <AccountCircleOutlined
                fontSize='small'
                sx={{
                  color: isActive('profile')
                    ? 'primary.main'
                    : 'text.secondary',
                }}
              />
            )}
          </ListItemIcon>
          <ListItemText
            primary='Account'
            primaryTypographyProps={{
              fontWeight: isActive('profile') ? 600 : 500,
              fontSize: '0.875rem',
              color: isActive('profile') ? 'primary.main' : 'text.primary',
            }}
          />
          <ArrowDropDown
            sx={{
              color: 'text.secondary',
              transform: !!profileMenuRef ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s ease-in-out',
            }}
          />
        </ListItemButton>
      </ListItem>
    </Stack>
  );

  // For mobile view
  if (smallScreen) {
    return (
      <>
        <IconButton
          color='inherit'
          aria-label='open drawer'
          edge='start'
          onClick={handleDrawerToggle}
        >
          <MenuIcon />
        </IconButton>
        <Drawer
          variant='temporary'
          anchor='right'
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile
          }}
          sx={{
            display: { xs: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 200 },
          }}
        >
          <Box
            sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              px: 2,
            }}
          >
            <Box sx={{ height: 54 }} />
            {accountNavigations}
            <Divider sx={{ my: 2 }} />
            {navigationContent}

            <ListItem
              disablePadding
              sx={{
                position: 'absolute',
                bottom: 16,
                width: 'calc(100% - 32px)',
                borderRadius: '8px',
                overflow: 'hidden',
              }}
            >
              <ListItemButton
                disabled={!entity || entityQuery.status === 'pending'}
                sx={{
                  borderRadius: '8px',
                  backgroundColor: 'transparent',
                }}
                onClick={() => {
                  if (smallScreen) handleDrawerToggle();
                  setProfileMenuRef(null);
                  signOut();
                  const keys = ['session', 'talent', 'entity'];
                  for (const key of keys) {
                    queryClient.invalidateQueries({ queryKey: [key] });
                    queryClient.removeQueries({ queryKey: [key] });
                  }

                  setUser(null);
                  setForRole(null);

                  router.replace('/');
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  {entityQuery.status === 'pending' ? (
                    <CircularProgress size={15} />
                  ) : (
                    <Logout
                      fontSize='small'
                      sx={{
                        width: 16,
                        height: 16,
                        color: 'error.main',
                      }}
                    />
                  )}
                </ListItemIcon>
                <ListItemText
                  primary='Log Out'
                  primaryTypographyProps={{
                    fontWeight: 600,
                    fontSize: '0.8rem',
                    color: 'error.main',
                  }}
                />
              </ListItemButton>
            </ListItem>
          </Box>
        </Drawer>
      </>
    );
  }

  // For desktop/tablet view
  return (
    <Box
      sx={{
        position: 'relative',
      }}
    >
      {navigationContent}

      <Popover
        anchorEl={profileMenuRef}
        open={!!profileMenuRef}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        // transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        onClose={() => setProfileMenuRef(null)}
      >
        {accountNavigations}

        <ListItem
          disablePadding
          sx={{
            borderRadius: '8px',
            overflow: 'hidden',
          }}
        >
          <ListItemButton
            disabled={!entity || entityQuery.status === 'pending'}
            sx={{
              borderRadius: '8px',
              backgroundColor: 'transparent',
            }}
            onClick={() => {
              if (smallScreen) handleDrawerToggle();
              setProfileMenuRef(null);
              signOut();
              const keys = ['session', 'talent', 'entity'];
              for (const key of keys) {
                queryClient.invalidateQueries({ queryKey: [key] });
                queryClient.removeQueries({ queryKey: [key] });
              }

              setUser(null);
              setForRole(null);

              router.replace('/');
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              {entityQuery.status === 'pending' ? (
                <CircularProgress size={15} />
              ) : (
                <Logout
                  fontSize='small'
                  sx={{
                    width: 16,
                    height: 16,
                    color: 'error.main',
                  }}
                />
              )}
            </ListItemIcon>
            <ListItemText
              primary='Log Out'
              primaryTypographyProps={{
                fontWeight: 600,
                fontSize: '0.8rem',
                color: 'error.main',
              }}
            />
          </ListItemButton>
        </ListItem>
      </Popover>
    </Box>
  );
}
