'use client';

import { Box, Stack, Typography, Paper } from '@mui/material';

export default function FormSection({ id, title, icon, children, action }) {
  return (
    <Paper
      id={id}
      elevation={0}
      sx={{
        mb: 3,
        borderRadius: 1,
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Stack
        direction='row'
        alignItems='center'
        justifyContent='space-between'
        sx={{
          p: 2,
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: 'grey.50',
        }}
      >
        <Stack direction='row' spacing={1} alignItems='center'>
          {icon}
          <Typography variant='subtitle1' sx={{ fontSize: '.85rem' }}>
            {title}
          </Typography>
        </Stack>
        {action}
      </Stack>
      <Box sx={{ p: 2 }}>{children}</Box>
    </Paper>
  );
}
