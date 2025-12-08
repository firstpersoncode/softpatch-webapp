import { Box, Paper, Stack, Typography } from '@mui/material';

const Section = ({ title, icon, children }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        mb: 3,
        borderRadius: 1,
        border: '1px solid',
        borderColor: 'divider',
        overflow: 'hidden',
      }}
    >
      <Stack
        direction='row'
        alignItems='center'
        spacing={1.5}
        sx={{
          px: 2.5,
          py: 2,
          borderBottom: '1px solid',
          borderColor: 'grey.50',
          bgcolor: 'grey.25',
        }}
      >
        <Box sx={{ color: 'primary.main', display: 'flex' }}>{icon}</Box>
        <Typography
          variant='h6'
          component='h3'
          sx={{
            fontSize: '0.875rem',
            fontWeight: '600',
            color: 'grey.900',
          }}
        >
          {title}
        </Typography>
      </Stack>
      <Box sx={{ p: 2.5, whiteSpace: 'pre-line', wordBreak: 'break-word' }}>
        {children}
      </Box>
    </Paper>
  );
};

export default Section;
