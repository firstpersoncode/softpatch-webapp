'use client';

import { useState, useRef, useEffect } from 'react';
import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  IconButton,
  Stack,
  List,
  ListItem,
  Box,
  Chip,
  TextField,
  Autocomplete,
  CircularProgress,
} from '@mui/material';
import {
  Close as CloseIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import Dialog from '@/app/components/Dialog';

export default function ManageGroupsDialog({
  open,
  onClose,
  candidate,
  currentGroups = [],
  availableGroups = [],
  onAddGroup,
  onRemoveGroup,
  onLoadMore,
  hasMore = false,
  isLoading = false,
  onSave,
}) {
  const [isAddingGroup, setIsAddingGroup] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const listboxRef = useRef(null);

  const handleAddGroup = () => {
    if (selectedGroup) {
      onAddGroup?.(selectedGroup.id);
      setSelectedGroup(null);
      setSearchTerm('');
      setIsAddingGroup(false);
    }
  };

  const handleCancelAdd = () => {
    setSelectedGroup(null);
    setSearchTerm('');
    setIsAddingGroup(false);
  };

  // Filter out groups that are already assigned
  const availableToAdd = availableGroups.filter(
    (group) => !currentGroups.some((current) => current.id === group.id)
  );

  // Handle scroll for pagination
  const handleScroll = (event) => {
    const listboxNode = event.currentTarget;
    const position = listboxNode.scrollTop + listboxNode.clientHeight;
    if (listboxNode.scrollHeight - position <= 50 && hasMore && !isLoading) {
      onLoadMore?.();
    }
  };

  return (
    <Dialog
      id='manage-groups-dialog'
      open={open}
      onClose={onClose}
      maxWidth='sm'
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle>
        <Stack
          direction='row'
          alignItems='center'
          justifyContent='space-between'
        >
          <Typography variant='h6'>Manage Groups</Typography>
        </Stack>
      </DialogTitle>
      <DialogContent dividers>
        {/* Add Group Section */}
        <Stack spacing={2} sx={{ mb: 3 }}>
          {isAddingGroup ? (
            <Stack direction='row' spacing={1} alignItems='flex-start'>
              <Autocomplete
                size='small'
                fullWidth
                options={availableToAdd}
                getOptionLabel={(option) => option.name}
                value={selectedGroup}
                onChange={(event, newValue) => setSelectedGroup(newValue)}
                inputValue={searchTerm}
                onInputChange={(event, newInputValue) => setSearchTerm(newInputValue)}
                loading={isLoading}
                noOptionsText='No groups available'
                ListboxProps={{
                  ref: listboxRef,
                  style: { maxHeight: 200 },
                  onScroll: handleScroll,
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label='Search Group'
                    placeholder='Type to search...'
                    InputProps={{
                      ...params.InputProps,
                      endAdornment: (
                        <>
                          {isLoading ? <CircularProgress size={20} /> : null}
                          {params.InputProps.endAdornment}
                        </>
                      ),
                    }}
                  />
                )}
                renderOption={(props, option) => (
                  <li {...props} key={option.id}>
                    <Box sx={{ width: '100%' }}>
                      <Typography variant='body2' fontWeight={500}>
                        {option.name}
                      </Typography>
                      {option.description && (
                        <Typography variant='caption' color='text.secondary'>
                          {option.description}
                        </Typography>
                      )}
                    </Box>
                  </li>
                )}
              />
              <Button
                variant='contained'
                size='small'
                onClick={handleAddGroup}
                disabled={!selectedGroup}
                sx={{ textTransform: 'none', minWidth: 'auto' }}
              >
                Add
              </Button>
              <Button
                variant='outlined'
                size='small'
                onClick={handleCancelAdd}
                sx={{ textTransform: 'none', minWidth: 'auto' }}
              >
                Cancel
              </Button>
            </Stack>
          ) : (
            <Button
              variant='outlined'
              startIcon={<AddIcon />}
              onClick={() => setIsAddingGroup(true)}
              disabled={availableToAdd.length === 0}
              sx={{ textTransform: 'none', alignSelf: 'flex-start' }}
            >
              Add to Group
            </Button>
          )}
        </Stack>

        {/* Current Groups List */}
        {currentGroups.length === 0 ? (
          <Box
            sx={{
              textAlign: 'center',
              py: 4,
              color: 'text.secondary',
            }}
          >
            <Typography variant='body2'>
              No groups assigned to this candidate
            </Typography>
          </Box>
        ) : (
          <List sx={{ py: 0 }}>
            {currentGroups.map((group) => (
              <ListItem
                key={group.id}
                sx={{
                  px: 0,
                  py: 1.5,
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                  '&:last-child': {
                    borderBottom: 'none',
                  },
                }}
              >
                <Stack
                  direction='row'
                  alignItems='center'
                  justifyContent='space-between'
                  sx={{ width: '100%' }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Typography variant='body2' fontWeight={500}>
                      {group.name}
                    </Typography>
                    {group.description && (
                      <Typography
                        variant='caption'
                        color='text.secondary'
                        sx={{ display: 'block', mt: 0.5 }}
                      >
                        {group.description}
                      </Typography>
                    )}
                    {group.memberCount !== undefined && (
                      <Chip
                        label={`${group.memberCount} members`}
                        size='small'
                        sx={{ mt: 0.5, height: 20, fontSize: '0.7rem' }}
                      />
                    )}
                  </Box>
                  <IconButton
                    size='small'
                    color='error'
                    onClick={() => onRemoveGroup?.(group.id)}
                  >
                    <DeleteIcon fontSize='small' />
                  </IconButton>
                </Stack>
              </ListItem>
            ))}
          </List>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          Close
        </Button>
        <Button 
          onClick={onSave} 
          variant='contained'
          sx={{ textTransform: 'none' }}
        >
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
}
