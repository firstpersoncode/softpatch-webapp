'use client';

import { Menu } from '@mui/icons-material';
import {
  Box,
  Button,
  Drawer,
  IconButton,
  Stack,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import Link from 'next/link';
import { useState } from 'react';

export default function HeaderMenu({ menu = [] }) {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  if (isMobile) {
    return (
      <>
        <IconButton color='inherit' edge='start' onClick={() => setOpen(true)}>
          <Menu />
        </IconButton>
        <Drawer
          variant='temporary'
          anchor='right'
          open={open}
          onClose={() => setOpen(false)}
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
            <Stack direction='column' gap={3}>
              {menu.map((item) => (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant='text'
                    color='primary'
                    sx={{
                      textDecoration: 'underline',
                      textTransform: 'none',
                      justifyContent: 'flex-start',
                    }}
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
            </Stack>
          </Box>
        </Drawer>
      </>
    );
  }

  return (
    <Stack direction='row' gap={3}>
      {menu.map((item) => (
        <Link key={item.href} href={item.href}>
          <Button
            variant='text'
            color='primary'
            sx={{ textDecoration: 'underline', textTransform: 'none' }}
          >
            {item.label}
          </Button>
        </Link>
      ))}
    </Stack>
  );
}
