'use client';

import {
  Box,
  Paper,
  Avatar,
  Stack,
  Typography,
  Chip,
  IconButton,
  useTheme,
  CardActionArea,
  Checkbox,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useMemo } from 'react';

function skillLevelColor(score, theme) {
  if (score <= 3)
    return {
      bgcolor: theme.palette.grey[300],
      color: theme.palette.text.primary,
    };
  if (score <= 5) return { bgcolor: theme.palette.info.main, color: '#fff' };
  return { bgcolor: theme.palette.success.main, color: '#fff' };
}

export default function TalentCard({
  talent,
  allowSelection = false,
  checked = false,
  onToggleSelect,
  onRemove,
  showLastActive = true,
  onClick,
}) {
  const yearsOfExperience = useMemo(() => {
    if (!talent?.experiences) return undefined;

    if (Array.isArray(talent.experiences) && talent.experiences.length > 0) {
      const startYears = new Set(
        talent.experiences.map((exp) => exp.start_year).map(Number)
      );
      const endYears = new Set(
        talent.experiences
          .map((exp) =>
            exp.end_year && !isNaN(exp.end_year) && Number(exp.end_year) > 0
              ? exp.end_year
              : new Date().getFullYear()
          )
          .map(Number)
      );
      const latestEndYear = Math.max(...endYears);
      const earliestStartYear = Math.min(...startYears);

      return latestEndYear - earliestStartYear;
    }

    return undefined;
  }, [talent]);
  return (
    <Paper
      sx={{
        display: 'flex',
        gap: 2,
        alignItems: 'center',
        width: '100%',
      }}
    >
      {allowSelection && (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {/* <input
            type='checkbox'
            checked={checked}
            onChange={onToggleSelect}
            aria-label={`select-${talent.id}`}
          /> */}
          <Checkbox
            color='secondary'
            checked={checked}
            onChange={onToggleSelect}
            inputProps={{ 'aria-label': `select-${talent.id}` }}
          />
        </Box>
      )}

      <CardActionArea onClick={onClick} sx={{ flex: 1, p: 2 }}>
        <Stack direction='row' spacing={2} alignItems='center'>
          <Avatar sx={{ bgcolor: (theme) => theme.palette.secondary.main }}>
            {talent?.profile?.name?.charAt(0) ??
              talent?.user?.email?.charAt(0) ??
              '?'}
          </Avatar>

          <Box sx={{ flex: 1 }}>
            <Stack
              direction='row'
              justifyContent='space-between'
              alignItems='center'
            >
              <Box>
                <Typography fontWeight={600}>
                  {talent?.profile?.name ?? talent?.user?.email ?? 'Unknown'}
                </Typography>
                {talent?.profile?.name && talent?.user?.email && (
                  <Typography variant='body2' color='text.secondary'>
                    {talent.user.email}
                  </Typography>
                )}
              </Box>

              {showLastActive && talent?.user?.last_login_at && (
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant='body2'>Last active</Typography>
                  <Typography variant='body2' fontWeight={600}>
                    {new Date(talent.user.last_login_at).toLocaleDateString()}
                  </Typography>
                </Box>
              )}
            </Stack>

            <Box
              sx={{
                mt: 1,
                display: 'flex',
                gap: 1,
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              {typeof yearsOfExperience !== 'undefined' && (
                <Typography variant='body2' color='text.secondary'>
                  Exp: {yearsOfExperience} yrs
                </Typography>
              )}
              {talent?.profile?.country && (
                <>
                  <Typography variant='body2' color='text.secondary'>
                    •
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    {talent.profile.country}
                  </Typography>
                </>
              )}
            </Box>

            {talent.skills?.length > 0 && (
              <Box sx={{ mt: 1, display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                {talent.skills.slice(0, 3).map((skill, i) => (
                  <SkillChip key={i} skill={skill} />
                ))}
                {talent.skills.length > 3 && (
                  <Chip
                    label={`+${talent.skills.length - 3} more`}
                    size='small'
                  />
                )}
              </Box>
            )}
          </Box>

          {onRemove && (
            <IconButton
              component='span'
              onClick={onRemove}
              size='small'
              aria-label='remove-talent'
            >
              <DeleteIcon />
            </IconButton>
          )}
        </Stack>
      </CardActionArea>
    </Paper>
  );
}

const SkillChip = ({ skill }) => {
  const theme = useTheme();
  const score = useMemo(() => {
    if (!skill.assessments?.length) return 0;
    return (
      skill.assessments.reduce((acc, curr) => acc + curr.score, 0) /
      skill.assessments.length
    );
  }, [skill]);
  const style = skillLevelColor(score, theme);

  return (
    <Chip
      label={`${skill.frameworks?.[0]?.name ?? 'Unknown'} (${score})`}
      size='small'
      sx={{
        fontWeight: 600,
        bgcolor: style.bgcolor,
        color: style.color,
      }}
    />
  );
};
