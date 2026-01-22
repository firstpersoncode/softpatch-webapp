import { Box, Stack, Typography } from '@mui/material';

const InfoItem = ({ label, value, icon }) => {
  if (!value) return null;

  return (
    <Stack direction='row' spacing={1.5} alignItems='flex-start' sx={{ mb: 2 }}>
      {icon && <Box sx={{ color: 'grey.500', display: 'flex' }}>{icon}</Box>}
      <Box>
        <Typography
          variant='caption'
          sx={{
            color: 'grey.500',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontWeight: '500',
            fontSize: '0.65rem',
            display: 'block',
            mb: 0.25,
          }}
        >
          {label}
        </Typography>
        <Typography
          variant='body2'
          sx={{
            color: 'grey.900',
            fontWeight: '500',
            fontSize: '0.8rem',
          }}
        >
          {value}
        </Typography>
      </Box>
    </Stack>
  );
};

export default InfoItem;
