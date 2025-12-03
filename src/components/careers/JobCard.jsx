import {
  Card,
  CardContent,
  Typography,
  Stack,
  Chip,
  Button,
  Box,
} from '@mui/material';
import {
  LocationOn as LocationIcon,
  Business as DepartmentIcon,
  AccessTime as TimeIcon,
} from '@mui/icons-material';

export default function JobCard({ job }) {
  return (
    <Card
      sx={{
        boxShadow: 'none',
        border: '1px solid',
        borderColor: 'divider',
        transition: 'all 0.3s',
        '&:hover': {
          boxShadow: 4,
          transform: 'translateY(-4px)',
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack spacing={2.5}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              {job.title}
            </Typography>
            <Stack
              direction="row"
              spacing={2}
              sx={{ color: 'text.secondary', flexWrap: 'wrap' }}
            >
              <Stack direction="row" spacing={0.5} alignItems="center">
                <DepartmentIcon sx={{ fontSize: 18 }} />
                <Typography variant="body2">{job.department}</Typography>
              </Stack>
              <Stack direction="row" spacing={0.5} alignItems="center">
                <LocationIcon sx={{ fontSize: 18 }} />
                <Typography variant="body2">{job.location}</Typography>
              </Stack>
              <Stack direction="row" spacing={0.5} alignItems="center">
                <TimeIcon sx={{ fontSize: 18 }} />
                <Typography variant="body2">{job.type}</Typography>
              </Stack>
            </Stack>
          </Box>

          <Typography
            variant="body2"
            sx={{ color: 'text.secondary', lineHeight: 1.7 }}
          >
            {job.description}
          </Typography>

          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
            {job.skills.map((skill, index) => (
              <Chip key={index} label={skill} size="small" variant="outlined" />
            ))}
          </Stack>

          <Button
            variant="contained"
            fullWidth
            sx={{ textTransform: 'none', mt: 'auto' }}
          >
            Apply Now
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
