import { Delete, EditNote } from '@mui/icons-material';
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';

export default function ExperienceCard({ experience, onEdit, onDelete }) {
  return (
    <Card
      elevation={2}
      sx={{
        position: 'relative',
        '&:hover': {
          elevation: 4,
          transform: 'translateY(-2px)',
          transition: 'all 0.2s ease-in-out',
        },
        transition: 'all 0.2s ease-in-out',
      }}
    >
      <CardActionArea onClick={e => {
        e.stopPropagation();
        onEdit();
      }}>
        <CardContent sx={{ pb: 2 }}>
          <Box
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
            }}
          >
            <Stack direction='row' spacing={0.5}>
              <IconButton
                size='small'
                color='warning'
                onClick={e => {
                  e.stopPropagation();
                  onEdit();
                }}
                sx={{
                  bgcolor: 'background.paper',
                  boxShadow: 1,
                  '&:hover': {
                    bgcolor: 'warning.light',
                    color: 'warning.contrastText',
                  },
                }}
              >
                <EditNote fontSize='small' />
              </IconButton>
              <IconButton
                size='small'
                color='error'
                onClick={e => {
                  e.stopPropagation();
                  onDelete();
                }}
                sx={{
                  bgcolor: 'background.paper',
                  boxShadow: 1,
                  '&:hover': {
                    bgcolor: 'error.light',
                    color: 'error.contrastText',
                  },
                }}
              >
                <Delete fontSize='small' />
              </IconButton>
            </Stack>
          </Box>

          {/* Timeline date badge for mobile */}
          <Chip
            label={`${experience.start_year} - ${
              experience.is_current ? 'Present' : experience.end_year
            }`}
            size='small'
            color={experience.is_current ? 'primary' : 'default'}
            variant={experience.is_current ? 'filled' : 'outlined'}
            sx={{
              mb: 2,
              fontWeight: 600,
              fontSize: '0.75rem',
              display: { xs: 'inline-flex', sm: 'none' },
            }}
          />

          {/* Job title */}
          <Typography
            variant='h6'
            sx={{
              fontWeight: 600,
              fontSize: '1.1rem',
              mb: 0.5,
              pr: 8, // Leave space for action buttons
              textAlign: 'left',
            }}
          >
            {experience.title}
          </Typography>

          {/* Company name */}
          <Typography
            variant='subtitle1'
            color='primary'
            sx={{
              fontWeight: 500,
              mb: 1.5,
              fontSize: '1rem',
              textAlign: 'left',
            }}
          >
            {experience.company}
          </Typography>

          {/* Achievement/Description */}
          {experience.achievement && (
            <Typography
              variant='body2'
              color='text.secondary'
              sx={{
                mb: 2,
                lineHeight: 1.6,
                fontStyle: 'italic',
                textAlign: 'left',
              }}
            >
              {experience.achievement}
            </Typography>
          )}

          {/* Technologies/Frameworks */}
          {experience.frameworks?.length > 0 && (
            <Box sx={{ textAlign: 'left' }}>
              <Stack
                direction='row'
                spacing={0.5}
                flexWrap='wrap'
                useFlexGap
                sx={{ justifyContent: 'flex-start' }}
              >
                {experience.frameworks.slice(0, 6).map((framework, idx) => (
                  <Chip
                    key={idx}
                    label={framework.name}
                    size='small'
                    variant='outlined'
                    color='primary'
                    sx={{
                      height: 24,
                      fontSize: '0.7rem',
                      '& .MuiChip-label': { px: 1.5 },
                      borderRadius: 3,
                    }}
                  />
                ))}
                {experience.frameworks.length > 6 && (
                  <Chip
                    label={`+${experience.frameworks.length - 6} more`}
                    size='small'
                    variant='filled'
                    color='secondary'
                    sx={{
                      height: 24,
                      fontSize: '0.7rem',
                      '& .MuiChip-label': { px: 1.5 },
                      borderRadius: 3,
                    }}
                  />
                )}
              </Stack>
            </Box>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export function ExperienceYearBadge({ isEven, experience }) {
  return (
    <Box sx={{ pt: 0.8 }}>
      <Stack
        alignItems='center'
        justifyContent={isEven ? 'flex-end' : 'flex-start'}
        direction='row'
        spacing={1}
      >
        <Typography
          variant='body2'
          sx={{
            fontWeight: 700,
            color: experience.is_current ? 'primary.main' : 'text.secondary',
            fontSize: '0.9rem',
            lineHeight: 1.2,
          }}
        >
          {experience.start_year}
        </Typography>
        <Typography
          variant='caption'
          sx={{
            color: 'text.disabled',
            display: 'block',
            fontSize: '0.7rem',
          }}
        >
          to
        </Typography>
        <Typography
          variant='body2'
          sx={{
            fontWeight: experience.is_current ? 700 : 500,
            color: experience.is_current ? 'primary.main' : 'text.secondary',
            fontSize: '0.9rem',
            lineHeight: 1.2,
          }}
        >
          {experience.is_current ? 'Present' : experience.end_year}
        </Typography>
      </Stack>
    </Box>
  );
}
