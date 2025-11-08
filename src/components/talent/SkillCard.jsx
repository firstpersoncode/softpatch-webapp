'use client';

import { Delete, Edit } from '@mui/icons-material';
import {
  Typography,
  Card,
  CardContent,
  Chip,
  CardActionArea,
  Stack,
} from '@mui/material';

const renderLevel = (level) => {
  // 0 - 3 Beginner
  // 4 - 6 Intermediate
  // 7 - 10 Advanced
  if (level >= 0 && level <= 3) return 'Beginner';
  if (level >= 4 && level <= 6) return 'Intermediate';
  if (level >= 7 && level <= 10) return 'Advanced';
  return 'Unknown';
};

const getLevelColor = (level) => {
  if (level >= 0 && level <= 3) return 'error.main';
  if (level >= 4 && level <= 6) return 'warning.main';
  if (level >= 7 && level <= 10) return 'success.main';
  return 'text.primary';
};

const renderStars = (level) => {
  const stars = [];
  const fullStars = Math.floor(level / 2);
  const halfStar = level % 2 === 1;

  for (let i = 0; i < fullStars; i++) {
    stars.push('★');
  }
  if (halfStar) {
    stars.push('☆');
  }
  while (stars.length < 5) {
    stars.push('☆');
  }
  return stars.join(' ');
};

const SkillCard = ({ skill, editable, onClick, actions }) => {
  return (
    <Card
      elevation={2}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        backgroundColor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        borderTopWidth: "4px",
        borderTopColor: 'primary.main',
        position: 'relative',
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        borderBottomLeftRadius: '50%',
        borderBottomRightRadius: '50%',
      }}
    >
      <CardActionArea
        onClick={(e) => {
          e.stopPropagation();
          if (onClick) onClick(e);
        }}
        sx={{ flexGrow: 1 }}
      >
        <CardContent
          sx={{ flexGrow: 1, textAlign: 'center', p: 2, pt: 5, pb: 6 }}
        >
          {editable && actions && (
            <Stack
              direction='row'
              spacing={1}
              sx={{
                position: 'absolute',
                top: 0,
                right: 0,
                justifyContent: 'flex-end',
                p: 1,
              }}
            >
              {actions.onEdit && (
                <Chip
                  label='Edit'
                  clickable
                  icon={<Edit sx={{ width: '15px' }} />}
                  onClick={(e) => {
                    e.stopPropagation();
                    actions.onEdit(e);
                  }}
                  sx={{ fontSize: '0.65rem' }}
                  size='small'
                />
              )}
              {actions.onDelete && (
                <Chip
                  label='Delete'
                  color='error'
                  clickable
                  icon={<Delete sx={{ width: '15px' }} />}
                  onClick={(e) => {
                    e.stopPropagation();
                    actions.onDelete(e);
                  }}
                  sx={{ fontSize: '0.65rem' }}
                  size='small'
                />
              )}
            </Stack>
          )}
          {!!skill.verified && (
            <Chip
              label='Verified'
              color='success'
              size='small'
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                zIndex: 1,
              }}
            />
          )}

          <Typography
            variant='h6'
            component='h3'
            gutterBottom
            sx={{ fontWeight: 600 }}
          >
            {skill.frameworks?.[0]?.name}
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            {renderLevel(Number(skill.self_score))}
          </Typography>
          <Typography
            variant='body2'
            color={getLevelColor(Number(skill.self_score))}
            sx={{ mt: 1 }}
          >
            {renderStars(Number(skill.self_score))}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default SkillCard;
