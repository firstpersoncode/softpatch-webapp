import { Box, Typography } from '@mui/material';
import Image from 'next/image';

export default function Logo() {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Image src='/logo.png' alt='Softpatch' width={30} height={30} />
      <Typography sx={{ fontSize: 14, ml: .5, fontWeight: 600, color: 'text.primary' }}>
        Softpatch
      </Typography>
    </Box>
  );
}
