'use client';

import { useMemo, useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Menu,
  MenuItem as MenuItemComponent,
  ListItemIcon,
  Stack,
  Chip,
  Button,
  Box,
  Divider,
  CardActionArea,
} from '@mui/material';
import {
  MoreVert as MoreVertIcon,
  Info as InfoIcon,
  NoteAlt as NoteAltIcon,
  Event as EventIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  AccessTime as AccessTimeIcon,
  Description as DescriptionIcon,
  History as HistoryIcon,
  SwapHoriz,
  Info,
} from '@mui/icons-material';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';

export default function CandidateCard({
  candidate,
  onDetails,
  onNotes,
  onLogs,
  onSchedule,
  onChangeStatus,
  onAddGroup,
  onRemove,
  onAddLabel,
  onMenuOpen,
}) {
  const [anchorEl, setAnchorEl] = useState(null);

  const {
    openingPipeline: { data: pipeline },
  } = useRecruiterProvider();

  const handleMenuOpen = (event) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
    onMenuOpen?.(candidate);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleAction = (action) => {
    handleMenuClose();
    action?.();
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const latestSchedule = useMemo(() => {
    if (!candidate.schedules?.length) return null;
    const pendingSchedules = candidate.schedules.filter(
      (s) => s.status === 'pending'
    );
    if (pendingSchedules.length === 0) return null;
    const latest = pendingSchedules.reduce((latest, current) => {
      return new Date(current.start_date) > new Date(latest.start_date)
        ? current
        : latest;
    });
    return latest;
  }, [candidate]);

  const latestNote = useMemo(() => {
    if (!candidate.notes?.length) return null;
    const notes = candidate.notes.filter((n) => n.type === 'note');
    if (notes.length === 0) return null;
    const latest = notes.reduce((latest, current) => {
      return new Date(current.created_at) > new Date(latest.created_at)
        ? current
        : latest;
    });
    return {
      ...latest,
      data: {
        ...latest.data,
        message:
          latest.data?.message?.replace(/<[^>]*>/g, ' ').slice(0, 100) || '',
      },
    };
  }, [candidate]);

  const user = useMemo(() => {
    return candidate.talent?.user || {};
  }, [candidate]);

  const profile = useMemo(() => {
    return candidate.talent?.profile || {};
  }, [candidate]);

  return (
    <>
      <Card
        sx={{
          mb: 2,
          borderRadius: 2,
          boxShadow: 1,
          '&:hover': {
            boxShadow: 3,
          },
        }}
      >
        {/* Latest Schedule */}
        {latestSchedule?.type && (
          <CardActionArea
            onClick={onSchedule}
            sx={{
              p: 1,
              px: 2,
              bgcolor:
                latestSchedule.type === 'interview'
                  ? 'info.main'
                  : 'secondary.main',
              display: 'flex',
              justifyContent: 'flex-start',
              gap: 1,
              alignItems: 'center',
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 0,
            }}
          >
            <Stack direction='row' spacing={0.5} alignItems='center'>
              <EventIcon sx={{ fontSize: 14, color: '#fff' }} />
              <Typography variant='body2' fontWeight={600} color='#fff'>
                {latestSchedule.type.charAt(0).toUpperCase() +
                  latestSchedule.type.slice(1)}
              </Typography>
            </Stack>
            <Divider
              orientation='vertical'
              sx={{ mx: 1, borderColor: '#fff', height: 15 }}
            />
            <Typography
              variant='caption'
              color='#fff'
              sx={{ fontWeight: 600, lineHeight: 1 }}
            >
              {formatDate(latestSchedule.start_date)}
            </Typography>
          </CardActionArea>
        )}

        <CardContent sx={{ p: 0 }}>
          {/* Header */}
          <Stack
            direction='row'
            justifyContent='space-between'
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            sx={{
              gap: 1,
              p: 1,
              borderBottom: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Stack
              direction='row'
              alignItems='flex-start'
              spacing={0.5}
              sx={{ px: 1, flex: 1 }}
            >
              <Typography variant='subtitle2' fontWeight={600} noWrap>
                {profile.name ?? user.email}
              </Typography>
              <IconButton onClick={onDetails} size='small' sx={{ p: 0 }}>
                <Info sx={{ fontSize: 16 }} />
              </IconButton>
            </Stack>

            <Stack
              direction='row'
              justifyContent='flex-end'
              alignItems='center'
              sx={{ gap: 1 }}
            >
              {!pipeline?.finished_at && (
                <IconButton size='small' sx={{ p: 0 }} onClick={onChangeStatus}>
                  <SwapHoriz />
                </IconButton>
              )}
              <IconButton size='small' sx={{ p: 0 }} onClick={handleMenuOpen}>
                <MoreVertIcon fontSize='small' />
              </IconButton>
            </Stack>
          </Stack>

          <Box sx={{ pt: 2, px: 2, mb: 1 }}>
            {/* Applied Date */}
            <Stack direction='row' spacing={0.5} alignItems='center'>
              <Chip
                icon={<AccessTimeIcon />}
                label={candidate.self_apply ? 'Self-applied' : 'Added'}
                size='small'
                color={candidate.self_apply ? 'info' : 'default'}
                sx={{ height: 20, fontSize: '0.75rem' }}
              />

              <Typography variant='caption' color='text.secondary'>
                {formatDate(candidate.created_at)}
              </Typography>
            </Stack>
          </Box>

          {/* Labels */}
          <Stack
            direction='row'
            spacing={0.5}
            flexWrap='wrap'
            justifyContent='flex-start'
            sx={{ px: 1, mb: 0.5, gap: 0.5 }}
          >
            {!pipeline?.finished_at && (
              <Button
                size='small'
                startIcon={<AddIcon />}
                onClick={() => onAddLabel?.()}
                sx={{
                  minWidth: 'auto',
                  p: 0,
                  px: 1,
                  height: 20,
                  fontSize: '0.7rem',
                  textTransform: 'none',
                }}
              >
                Label
              </Button>
            )}
            {candidate.labels?.slice(0, 2).map((label) => (
              <Chip
                key={label.id}
                label={label.name}
                size='small'
                color='primary'
                sx={{ height: 20, fontSize: '0.7rem' }}
              />
            ))}
            {candidate.labels?.length > 2 && (
              <Chip
                label={`+${candidate.labels.length - 2}`}
                size='small'
                sx={{ height: 20, fontSize: '0.7rem' }}
              />
            )}
          </Stack>

          {/* Groups */}
          <Stack
            direction='row'
            spacing={0.5}
            flexWrap='wrap'
            justifyContent='flex-start'
            sx={{ px: 1, gap: 0.5 }}
          >
            {!pipeline?.finished_at && (
              <Button
                size='small'
                startIcon={<AddIcon />}
                onClick={() => onAddGroup?.()}
                color='secondary'
                sx={{
                  minWidth: 'auto',
                  p: 0,
                  px: 1,
                  height: 20,
                  fontSize: '0.7rem',
                  textTransform: 'none',
                }}
              >
                Group
              </Button>
            )}
            {candidate.groups?.slice(0, 2).map((group) => (
              <Chip
                key={group.id}
                label={group.name}
                size='small'
                color='secondary'
                sx={{
                  height: 20,
                  fontSize: '0.7rem',
                  maxWidth: '100px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              />
            ))}
            {candidate.groups?.length > 2 && (
              <Chip
                label={`+${candidate.groups.length - 2}`}
                size='small'
                sx={{ height: 20, fontSize: '0.7rem' }}
              />
            )}
          </Stack>
        </CardContent>

        {/* Latest Note */}
        <CardActionArea
          onClick={onNotes}
          sx={{
            mt: 2,
            p: 2,
            bgcolor: 'grey.200',
            borderTop: '1px solid',
            borderColor: 'divider',
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
          }}
        >
          <Box>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Stack direction='row' spacing={0.5} alignItems='center'>
                <DescriptionIcon sx={{ fontSize: 12, color: 'warning.main' }} />
                <Typography
                  variant='body2'
                  fontWeight={600}
                  color='warning.main'
                  sx={{ fontSize: '0.75rem', lineHeight: 1 }}
                >
                  {latestNote ? 'Latest Note' : 'Notes'}
                </Typography>
              </Stack>
              {latestNote && (
                <Typography
                  variant='caption'
                  color='text.secondary'
                  sx={{ display: 'block', lineHeight: 1, fontSize: '0.65rem' }}
                >
                  {formatDate(latestNote.created_at)}
                </Typography>
              )}
            </Box>
            {latestNote?.data?.message && (
              <Typography
                variant='caption'
                color='text.secondary'
                sx={{
                  mt: 1,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {latestNote.data.message}...
              </Typography>
            )}
          </Box>
        </CardActionArea>
      </Card>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItemComponent onClick={() => handleAction(onDetails)}>
          <ListItemIcon>
            <InfoIcon fontSize='small' />
          </ListItemIcon>
          Details
        </MenuItemComponent>
        <MenuItemComponent onClick={() => handleAction(onSchedule)}>
          <ListItemIcon>
            <EventIcon fontSize='small' />
          </ListItemIcon>
          Schedule
        </MenuItemComponent>
        <MenuItemComponent onClick={() => handleAction(onLogs)}>
          <ListItemIcon>
            <HistoryIcon fontSize='small' />
          </ListItemIcon>
          Logs
        </MenuItemComponent>

        {!pipeline?.finished_at && (
          <MenuItemComponent onClick={() => handleAction(onRemove)}>
            <ListItemIcon>
              <DeleteIcon fontSize='small' color='error' />
            </ListItemIcon>
            <Typography color='error.main'>Remove</Typography>
          </MenuItemComponent>
        )}
      </Menu>
    </>
  );
}
