import { Box, Button, Typography } from '@mui/material';
import Link from 'next/link';
import Logo from '../Logo';

export default function Header({ logoMarginLeft = 0, actions }) {
  return (
    <Box
      component='header'
      sx={{
        height: 64,
        py: 3,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        position: 'sticky',
        top: 0,
        width: '100%',
        backgroundColor: 'background.paper',
        zIndex: 500,
      }}
    >
      <Button
        variant='text'
        component={Link}
        href='/talent'
        sx={{ minWidth: 'auto', textTransform: 'none', p: 0, ml: logoMarginLeft }}
      >
        <Logo />
      </Button>
      <Box sx={{ flexGrow: 1 }} />
      {actions}
    </Box>
  );
}
