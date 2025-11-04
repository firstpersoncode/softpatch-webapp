'use client';

import {
  Box,
  Stack,
  Typography,
  Tooltip,
} from '@mui/material';
import { Info } from '@mui/icons-material';

export default function LabeledInput({
  label,
  required,
  children,
  tooltip,
  fullWidth = true,
}) {
  return (
    <Box sx={{ mb: 2, width: fullWidth ? '100%' : 'auto' }}>
      <Stack direction='row' spacing={0.5} alignItems='center' sx={{ mb: 0.5 }}>
        <Typography variant='body2' fontWeight='500' color='text.secondary'>
          {label}
          {required && <span style={{ color: 'red' }}>*</span>}
        </Typography>
        {tooltip && (
          <Tooltip title={tooltip}>
            <Info fontSize='small' color='action' sx={{ fontSize: 16 }} />
          </Tooltip>
        )}
      </Stack>
      {children}
    </Box>
  );
};

