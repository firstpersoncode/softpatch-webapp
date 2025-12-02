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
  GroupWork as GroupWorkIcon,
} from '@mui/icons-material';

export default function CandidateCard({
  candidate,
  onDetails,
  onNotes,
  onLogs,
  onSchedule,
  onChangeStatus,
  onGroup,
  onRemove,
  onAddLabel,
  onMenuOpen,
}) {
  const [anchorEl, setAnchorEl] = useState(null);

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
    return latest;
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
        {latestSchedule && (
          <CardActionArea
            onClick={onSchedule}
            sx={{
              p: 2,
              pb: 1,
              bgcolor: 'info.main',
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
                {latestSchedule.type}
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

        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
          {/* Header */}
          <Stack
            direction='row'
            justifyContent='space-between'
            alignItems='flex-start'
            mb={1}
          >
            <Box sx={{ flex: 1 }}>
              <Stack direction='row' spacing={1} alignItems='center'>
                <Typography variant='subtitle2' fontWeight={600} noWrap>
                  {profile.name}
                </Typography>
                {candidate.self_apply && (
                  <Chip
                    label='Self-applied'
                    size='small'
                    color='info'
                    sx={{ height: 20, fontSize: '0.7rem' }}
                  />
                )}
              </Stack>
              <Typography variant='caption' color='text.secondary' noWrap>
                {user.email}
              </Typography>
            </Box>
            <IconButton size='small' onClick={handleMenuOpen}>
              <MoreVertIcon fontSize='small' />
            </IconButton>
          </Stack>

          {/* Job Title */}
          {profile.title && (
            <Typography
              variant='caption'
              color='text.secondary'
              sx={{ mb: 1, display: 'block' }}
            >
              {profile.title}
            </Typography>
          )}

          {/* Applied Date */}
          <Stack
            direction='row'
            spacing={0.5}
            alignItems='center'
            sx={{ mt: 1 }}
          >
            <AccessTimeIcon sx={{ fontSize: 12, color: 'text.secondary' }} />
            <Typography variant='caption' color='text.secondary'>
              {candidate.self_apply ? 'Applied' : 'Added'}:{' '}
              {formatDate(candidate.created_at)}
            </Typography>
          </Stack>

          {/* Labels */}
          <Stack
            direction='row'
            spacing={0.5}
            flexWrap='wrap'
            justifyContent='flex-end'
            sx={{ my: 1, gap: 0.5 }}
          >
            {candidate.labels?.slice(0, 2).map((label) => (
              <Chip
                key={label.id}
                label={label.name}
                size='small'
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
            <Button
              size='small'
              startIcon={<AddIcon />}
              onClick={() => onAddLabel?.()}
              sx={{
                minWidth: 'auto',
                px: 1,
                height: 20,
                fontSize: '0.7rem',
                textTransform: 'none',
              }}
            >
              Label
            </Button>
          </Stack>
        </CardContent>

        {/* Latest Note */}
        {latestNote && (
          <CardActionArea
            onClick={onNotes}
            sx={{
              p: 2,
              pt: 1,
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
                  mb: 1,
                }}
              >
                <Stack direction='row' spacing={0.5} alignItems='center'>
                  <DescriptionIcon
                    sx={{ fontSize: 14, color: 'warning.main' }}
                  />
                  <Typography
                    variant='body2'
                    fontWeight={600}
                    color='warning.main'
                  >
                    Latest Note
                  </Typography>
                </Stack>
                <Typography
                  variant='caption'
                  color='text.secondary'
                  sx={{ display: 'block', lineHeight: 1 }}
                >
                  {formatDate(latestNote.created_at)}
                </Typography>
              </Box>
              {latestNote.data?.message && (
                <Typography
                  variant='caption'
                  color='text.secondary'
                  sx={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {latestNote.data.message.slice(0, 100)}
                  {latestNote.data.message.slice(0, 100).length > 0
                    ? '...'
                    : ''}
                </Typography>
              )}
            </Box>
          </CardActionArea>
        )}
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
        <MenuItemComponent onClick={() => handleAction(onGroup)}>
          <ListItemIcon>
            <GroupWorkIcon fontSize='small' />
          </ListItemIcon>
          Group
        </MenuItemComponent>
        <MenuItemComponent onClick={() => handleAction(onNotes)}>
          <ListItemIcon>
            <NoteAltIcon fontSize='small' />
          </ListItemIcon>
          Notes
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

        <MenuItemComponent onClick={() => handleAction(onChangeStatus)}>
          <ListItemIcon>
            <SwapHoriz fontSize='small' />
          </ListItemIcon>
          Status
        </MenuItemComponent>
        <MenuItemComponent onClick={() => handleAction(onRemove)}>
          <ListItemIcon>
            <DeleteIcon fontSize='small' color='error' />
          </ListItemIcon>
          <Typography color='error.main'>Remove</Typography>
        </MenuItemComponent>
      </Menu>
    </>
  );
}
