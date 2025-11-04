'use client';

import {
  AccountCircleOutlined,
  Logout,
  WorkOutline,
  Menu as MenuIcon,
  Close as CloseIcon,
  Work,
  Home,
  ArrowDropDown,
  BadgeOutlined,
  FolderCopyOutlined,
  HotelClass,
  Info,
} from '@mui/icons-material';
import {
  Box,
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  useMediaQuery,
  useTheme,
  IconButton,
  Drawer,
  CircularProgress,
  Collapse,
} from '@mui/material';
import Link from 'next/link';
import { useState } from 'react';
import { useTalentCommon } from '@/providers/talent/TalentCommonProvider';
import { signOut } from '@/services/session';
import { usePathname } from 'next/navigation';

export default function SideBar() {
  const { entityQuery, entity } = useTalentCommon();
  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);

  const smallScreen = isTablet || isMobile;
  const isActive = (path) =>
    path === 'home'
      ? pathname === '/talent'
      : pathname.split('/').includes(path);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const sidebarContent = (
    <>
      <Box
        sx={{
          borderBottom: '1px solid',
          borderColor: 'grey.200',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: 1,
        }}
      >
        {smallScreen && (
          <IconButton onClick={handleDrawerToggle} sx={{ mr: 1 }}>
            <CloseIcon />
          </IconButton>
        )}
      </Box>

      <List
        sx={{
          px: 2,
          flex: 1,
        }}
      >
        <Typography
          variant='overline'
          sx={{
            pt: 2,
            px: 2,
            mb: 1,
            display: 'block',
            color: 'text.secondary',
            fontWeight: 500,
          }}
        >
          Main Menu
        </Typography>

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
            href='/talent'
            sx={{
              py: 1.2,
              borderRadius: '8px',
              backgroundColor: isActive('home')
                ? 'primary.lighter'
                : 'transparent',
              '&:hover': {
                backgroundColor: isActive('home')
                  ? 'primary.lighter'
                  : 'grey.100',
              },
            }}
            onClick={smallScreen ? handleDrawerToggle : undefined}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <Home
                fontSize='small'
                sx={{
                  color: isActive('home') ? 'primary.main' : 'text.secondary',
                }}
              />
            </ListItemIcon>
            <ListItemText
              primary='Home'
              primaryTypographyProps={{
                fontWeight: isActive('home') ? 600 : 500,
                fontSize: '0.875rem',
                color: isActive('home') ? 'primary.main' : 'text.primary',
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
          }}
        >
          <ListItemButton
            disabled={!entity || entityQuery.isFetching}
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
            onClick={() => {
              setOpenProfile(v => !v);
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              {entityQuery.isFetching ? (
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
              primary='Profile'
              primaryTypographyProps={{
                fontWeight: isActive('profile') ? 600 : 500,
                fontSize: '0.875rem',
                color: isActive('profile') ? 'primary.main' : 'text.primary',
              }}
            />
            <ArrowDropDown
              sx={{
                color: 'text.secondary',
                transform: openProfile
                  ? 'rotate(180deg)'
                  : 'rotate(0deg)',
                transition: 'transform 0.2s ease-in-out',
              }}
            />
          </ListItemButton>
        </ListItem>

        <Collapse in={openProfile} timeout='auto' unmountOnExit>
          <ListItem
            disablePadding
            sx={{
              pl: 2,
              mb: 1,
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            <ListItemButton
              disabled={!entity || entityQuery.isFetching}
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
              onClick={smallScreen ? handleDrawerToggle : undefined}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                {entityQuery.isFetching ? (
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
              pl: 2,
              mb: 1,
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            <ListItemButton
              disabled={!entity || entityQuery.isFetching}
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
              onClick={smallScreen ? handleDrawerToggle : undefined}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                {entityQuery.isFetching ? (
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
                  color: isActive('experiences')
                    ? 'primary.main'
                    : 'text.primary',
                }}
              />
            </ListItemButton>
          </ListItem>
          <ListItem
            disablePadding
            sx={{
              pl: 2,
              mb: 1,
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            <ListItemButton
              disabled={!entity || entityQuery.isFetching}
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
              onClick={smallScreen ? handleDrawerToggle : undefined}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                {entityQuery.isFetching ? (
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
              pl: 2,
              mb: 1,
              borderRadius: '8px',
              overflow: 'hidden',
            }}
          >
            <ListItemButton
              disabled={!entity || entityQuery.isFetching}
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
              onClick={smallScreen ? handleDrawerToggle : undefined}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                {entityQuery.isFetching ? (
                  <CircularProgress size={15} />
                ) : (
                  <HotelClass
                    fontSize='small'
                    sx={{
                      width: 16,
                      height: 16,
                      color: isActive('skills')
                        ? 'primary.main'
                        : 'text.secondary',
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
        </Collapse>

        <Typography
          variant='overline'
          sx={{
            pt: 2,
            px: 2,
            mb: 1,
            display: 'block',
            color: 'text.secondary',
            fontWeight: 500,
          }}
        >
          Jobs
        </Typography>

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
            href='/talent/openings'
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
            <ListItemIcon sx={{ minWidth: 40 }}>
              <WorkOutline
                fontSize='small'
                sx={{
                  color: isActive('openings')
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
          }}
        >
          <ListItemButton
            disabled={!entity || entityQuery.isFetching}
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
            <ListItemIcon sx={{ minWidth: 40 }}>
              {entityQuery.isFetching ? (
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
                color: isActive('applications')
                  ? 'primary.main'
                  : 'text.primary',
              }}
            />
          </ListItemButton>
        </ListItem>
      </List>

      {!!entity && (
        <Box sx={{ p: 3, position: 'absolute', bottom: 16, width: '100%' }}>
          <Button
            onClick={signOut}
            fullWidth
            variant='text'
            color='error'
            size='medium'
            startIcon={<Logout />}
            sx={{
              justifyContent: 'flex-start',
              textTransform: 'none',
              fontWeight: 500,
              borderRadius: '8px',
              py: 1,
              color: 'error.main',
              '&:hover': {
                backgroundColor: 'error.lighter',
              },
            }}
          >
            Log Out
          </Button>
        </Box>
      )}
    </>
  );

  // For mobile view
  if (smallScreen) {
    return (
      <>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            height: '60px',
            px: 2,
            position: 'fixed',
            top: 0,
            zIndex: 1000,
          }}
        >
          <IconButton
            color='inherit'
            aria-label='open drawer'
            edge='start'
            onClick={handleDrawerToggle}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
        </Box>
        <Drawer
          variant='temporary'
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile
          }}
          sx={{
            display: { xs: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280 },
          }}
        >
          <Box
            sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {sidebarContent}
          </Box>
        </Drawer>
      </>
    );
  }

  // For desktop/tablet view
  return (
    <Box
      sx={{
        borderRight: '1px solid',
        borderColor: 'divider',
        height: '100vh',
        width: '100%',
        position: 'relative'
      }}
    >
      {sidebarContent}
    </Box>
  );
}
