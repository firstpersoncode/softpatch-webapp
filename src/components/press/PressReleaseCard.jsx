import {
  Card,
  CardContent,
  Typography,
  Stack,
  Chip,
  Button,
  Box,
} from '@mui/material';
import { CalendarToday as CalendarIcon } from '@mui/icons-material';

export default function PressReleaseCard({ release }) {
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
      <CardContent sx={{ p: 4 }}>
        <Stack spacing={2.5}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip label={release.category} size="small" color="primary" />
            <Stack direction="row" spacing={0.5} alignItems="center">
              <CalendarIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {new Date(release.date).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </Typography>
            </Stack>
          </Stack>

          <Box>
            <Typography
              variant="h5"
              sx={{ fontWeight: 600, mb: 1.5, cursor: 'pointer' }}
            >
              {release.title}
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: 'text.secondary', lineHeight: 1.7 }}
            >
              {release.excerpt}
            </Typography>
          </Box>

          <Button
            variant="text"
            sx={{ textTransform: 'none', alignSelf: 'flex-start' }}
          >
            Read Full Release →
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
