import { Edit, Home, Menu } from '@mui/icons-material';
import {
  Button,
  Drawer,
  IconButton,
  Stack,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function ProfileMenu({ disabled }) {
  const items = [
    { label: 'Profile', href: '/talent/profile' },
    { label: 'Experiences', href: '/talent/profile/experiences' },
    { label: 'Portfolio', href: '/talent/profile/projects' },
    { label: 'Skills', href: '/talent/profile/skills' },
  ];

  const currentPath = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  const isSmallScreen = isMobile || isTablet;

  const [open, setOpen] = useState(false);

  const toggleDrawer = () => {
    setOpen((v) => !v);
  };

  if (isSmallScreen) {
    return (
      <>
        <IconButton onClick={toggleDrawer}>
          <Menu />
        </IconButton>

        <Drawer
          anchor='right'
          open={open}
          onClose={toggleDrawer}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile
          }}
        >
          <Stack
            direction='column'
            alignItems='flex-start'
            spacing={2}
            sx={{ p: 2, width: 200 }}
          >
            <Button
              LinkComponent={Link}
              href='/talent'
              size='large'
              variant='text'
              startIcon={<Home />}
            >
              Home
            </Button>
            {items.map((item) => (
              <Button
                key={item.label}
                disabled={disabled}
                LinkComponent={Link}
                href={item.href}
                sx={{
                  textTransform: 'none',
                  fontWeight: currentPath === item.href ? '600' : '400',
                  justifyContent: 'flex-start',
                }}
                variant={currentPath === item.href ? 'outlined' : 'text'}
                endIcon={
                  currentPath === item.href ? (
                    <Edit fontSize='small' />
                  ) : undefined
                }
                size='small'
                onClick={toggleDrawer}
              >
                {item.label}
              </Button>
            ))}
          </Stack>
        </Drawer>
      </>
    );
  }

  return (
    <Stack direction='row' spacing={1}>
      {items.map((item) => (
        <Button
          key={item.label}
          disabled={disabled}
          LinkComponent={Link}
          href={item.href}
          sx={{
            textTransform: 'none',
            fontWeight: currentPath === item.href ? '600' : '400',
          }}
          variant={currentPath === item.href ? 'outlined' : 'text'}
          endIcon={
            currentPath === item.href ? <Edit fontSize='small' /> : undefined
          }
          size='small'
        >
          {item.label}
        </Button>
      ))}
    </Stack>
  );
}
