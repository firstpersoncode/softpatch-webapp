import { Box, Button, IconButton, Typography } from '@mui/material';
import Link from 'next/link';
import Logo from '../Logo';
import { ArrowBack } from '@mui/icons-material';

export default function Header({ logoHref = "/talent", actions, onBack }) {
  return (
    <Box
      component='header'
      sx={{
        height: 64,
        py: 3,
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        position: 'sticky',
        top: 0,
        width: '100%',
        backgroundColor: 'background.paper',
        zIndex: 500,
      }}
    >
      {onBack && (
        <IconButton
          onClick={onBack}
          size="small"
        >
          <ArrowBack />
        </IconButton>
      )}
      <Button
        variant='text'
        component={Link}
        href={logoHref}
        sx={{ minWidth: 'auto', textTransform: 'none', p: 0 }}
      >
        <Logo />
      </Button>
      <Box sx={{ flexGrow: 1 }} />
      {actions}
    </Box>
  );
}
