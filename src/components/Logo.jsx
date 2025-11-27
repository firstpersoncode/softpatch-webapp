import { Box, Typography } from '@mui/material';
import Image from 'next/image';

export default function Logo({ textColor = 'text.primary' }) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Image unoptimized src='/logo.png' alt='Softpatch' width={30} height={30} />
      <Typography
        sx={{ fontSize: 14, ml: 0.5, fontWeight: 600, color: textColor }}
      >
        Softpatch
      </Typography>
    </Box>
  );
}
