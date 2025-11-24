'use client';

import { useState, useMemo } from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Button,
  IconButton,
  Typography,
  TextField,
  Chip,
  Stack,
  Menu,
  MenuItem as MenuItemComponent,
  ListItemIcon,
  CircularProgress,
  TableSortLabel,
  DialogTitle,
  DialogContent,
  DialogActions,
  Skeleton,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Search as SearchIcon,
  MoreVert as MoreVertIcon,
  Clear,
} from '@mui/icons-material';
import EditGroupDialog from './EditGroupDialog';
import DeleteGroupDialog from './DeleteGroupDialog';
import CreateGroupDialog from './CreateGroupDialog';
import Dialog from '@/components/Dialog';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import LabelSelect from './LabelSelect';

export default function TalentGroupDialog({ open, onClose }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  const {
    talentGroup: {
      data: talentGroups = [],
      query: talentGroupsQuery,
      filters,
      setFilters,
      count: { data: talentGroupsCount, query: talentGroupsCountQuery  },
    },
  } = useRecruiterProvider();

  const isLoading = talentGroupsQuery.status === 'pending'; // Replace with actual loading state
  
  const handleChangePage = (event, newPage) => {
    setFilters({ page: newPage + 1 });
  };

  const handleChangeRowsPerPage = (event) => {
    setFilters({ page: 1, limit: parseInt(event.target.value, 10) });
  };

  const handleMenuOpen = (event, groupId) => {
    setAnchorEl(event.currentTarget);
    setSelectedGroupId(groupId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedGroupId(null);
  };

  const handleEditGroup = () => {
    setOpenEditDialog(true);
  };

  const handleDeleteGroup = () => {
    setOpenDeleteDialog(true);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const selectedGroup = talentGroups.find(
    (group) => group.id === selectedGroupId
  );

  return (
    <>
      <Dialog
        id='talent-groups-dialog'
        fullWidth
        maxWidth='lg'
        open={open}
        onClose={onClose}
      >
        <DialogTitle>
          <Typography
            variant='h4'
            component='h1'
            sx={{
              fontWeight: 700,
              mb: 1,
              display: { xs: 'none', sm: 'block' },
            }}
          >
            Talent Groups
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            Organize and manage your talent groups with labels for easy access
          </Typography>
        </DialogTitle>
        <DialogContent>
          {/* Header */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              mt: { xs: 6, sm: 0 },
              mb: 2,
              gap: 2,
              position: 'sticky',
              top: 0,
              backgroundColor: 'background.paper',
              zIndex: 10,
            }}
          >
            <Stack
              direction='row'
              spacing={2}
              sx={{
                order: { xs: 1, sm: 0 },
              }}
            >
              <TextField
                placeholder='Search groups...'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                size='small'
                sx={{
                  minWidth: { xs: 'none', sm: 300 },
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'grey.50',
                    borderRadius: 2,
                    '&:hover': {
                      backgroundColor: 'grey.100',
                    },
                    '&.Mui-focused': {
                      backgroundColor: 'background.paper',
                    },
                  },
                }}
                InputProps={{
                  endAdornment: searchTerm ? (
                    <IconButton
                      onClick={() => {
                        setSearchTerm('');
                        setFilters({ search: '' });
                      }}
                      edge='end'
                    >
                      <Clear />
                    </IconButton>
                  ) : undefined,
                }}
              />
              <Button
                disabled={isLoading || !searchTerm}
                variant='contained'
                size='small'
                startIcon={<SearchIcon />}
                sx={{
                  borderRadius: 2,
                  textTransform: 'none',
                  fontSize: '.85rem',
                }}
                onClick={() => setFilters({ search: searchTerm })}
              >
                Search
              </Button>
            </Stack>

            <Button
              variant='contained'
              startIcon={
                isLoading ? <CircularProgress size={20} /> : <AddIcon />
              }
              size='large'
              disabled={isLoading}
              onClick={() => setOpenCreateDialog(true)}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                order: { xs: 0, sm: 1 },
                fontSize: '1rem',
              }}
            >
              Create Group
            </Button>
          </Box>

          {/* Filters */}
          <Box
            sx={{
              display: 'flex',
              gap: 1.5,
              flexWrap: 'wrap',
              alignItems: 'center',
              mb: 2,
            }}
          >
            {/* Labels Filter (UI-only, non-functional) */}
            <Box sx={{ minWidth: 250, flex: { xs: 1, sm: 'none' } }}>
              <LabelSelect
                limitTags={3}
                value={filters.labels}
                placeholder='Labels'
                disableCloseOnSelect
                onChange={(_, v) => setFilters({ labels: v })}
                textFieldProps={{
                  size: 'small',
                  placeholder: 'Labels',
                }}
              />
            </Box>

            {/* Clear Filters (UI-only) */}
            {filters.labels?.length > 0 && (
              <Button
                variant='text'
                size='small'
                onClick={() => {
                  setFilters({ labels: [] });
                }}
                sx={{
                  color: 'grey.600',
                  fontSize: '0.75rem',
                  textTransform: 'none',
                  minWidth: 'auto',
                  px: 1,
                }}
              >
                Clear filters
              </Button>
            )}
          </Box>

          {/* Table */}
          <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontSize: '.85rem', fontWeight: 600 }}>
                    <TableSortLabel
                      active={filters.sortBy === 'name'}
                      direction={
                        filters.sortBy === 'name' ? filters.sort : 'asc'
                      }
                      onClick={() =>
                        setFilters({
                          sortBy: 'name',
                          sort:
                            filters.sortBy === 'name' && filters.sort === 'asc'
                              ? 'desc'
                              : 'asc',
                        })
                      }
                    >
                      Group Name
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontSize: '.85rem', fontWeight: 600 }}>
                    <TableSortLabel
                      active={filters.sortBy === 'created_at'}
                      direction={
                        filters.sortBy === 'created_at' ? filters.sort : 'asc'
                      }
                      onClick={() =>
                        setFilters({
                          sortBy: 'created_at',
                          sort:
                            filters.sortBy === 'created_at' &&
                            filters.sort === 'asc'
                              ? 'desc'
                              : 'asc',
                        })
                      }
                    >
                      Created At
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontSize: '.85rem', fontWeight: 600 }}>
                    <TableSortLabel
                      active={filters.sortBy === 'talents'}
                      direction={
                        filters.sortBy === 'talents' ? filters.sort : 'asc'
                      }
                      onClick={() =>
                        setFilters({
                          sortBy: 'talents',
                          sort:
                            filters.sortBy === 'talents' &&
                            filters.sort === 'asc'
                              ? 'desc'
                              : 'asc',
                        })
                      }
                    >
                      Total Talents
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ fontSize: '.85rem', fontWeight: 600 }}>
                    Labels
                  </TableCell>
                  <TableCell sx={{ fontSize: '.85rem', fontWeight: 600 }} />
                </TableRow>
              </TableHead>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={5} sx={{ textAlign: 'center', py: 8 }}>
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : talentGroups.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} sx={{ textAlign: 'center', py: 8 }}>
                      <Typography variant='h6' color='grey.600' sx={{ mb: 2 }}>
                        No talent groups yet
                      </Typography>
                      <Button
                        variant='contained'
                        startIcon={<AddIcon />}
                        onClick={() => setOpenCreateDialog(true)}
                        sx={{ borderRadius: 2, textTransform: 'none' }}
                      >
                        Create Group
                      </Button>
                    </TableCell>
                  </TableRow>
                ) : (
                  talentGroups.map((group) => (
                    <TableRow key={group.id} hover>
                      <TableCell>
                        <Typography
                          fontWeight='500'
                          sx={{ fontSize: '.95rem' }}
                        >
                          {group.name}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography
                          sx={{ fontSize: '.9rem', color: 'grey.700' }}
                        >
                          {formatDate(group.created_at)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={group.talents.length}
                          size='small'
                          color={group.talents.length > 0 ? 'info' : 'default'}
                          sx={{ fontWeight: 600 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            gap: 0.5,
                            flexWrap: 'wrap',
                          }}
                        >
                          {group.labels.slice(0, 3).map((label) => (
                            <Chip
                              key={label.id}
                              label={label.name}
                              size='small'
                              variant='outlined'
                              sx={{
                                fontSize: '.75rem',
                              }}
                            />
                          ))}
                          {group.labels.length > 3 && (
                            <Chip
                              label={`+${group.labels.length - 3}`}
                              size='small'
                              variant='outlined'
                              sx={{
                                fontSize: '.65rem',
                                color: 'grey.600',
                              }}
                            />
                          )}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <IconButton
                          onClick={(e) => handleMenuOpen(e, group.id)}
                          size='small'
                        >
                          <MoreVertIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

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
            <MenuItemComponent onClick={handleEditGroup}>
              <ListItemIcon>
                <EditIcon fontSize='small' />
              </ListItemIcon>
              Edit
            </MenuItemComponent>
            <MenuItemComponent onClick={handleDeleteGroup}>
              <ListItemIcon>
                <DeleteIcon fontSize='small' color='error' />
              </ListItemIcon>
              <Typography color='error.main'>Delete</Typography>
            </MenuItemComponent>
          </Menu>
        </DialogContent>
        <DialogActions
          sx={{
            px: 2,
            pb: 1,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* Pagination */}
          {!talentGroupsCount || talentGroupsCountQuery.status === 'pending' ? (
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Skeleton width={250} height={50} />
            </Box>
          ) : (
            <TablePagination
              component='div'
              count={talentGroupsCount}
              page={filters.page - 1}
              onPageChange={handleChangePage}
              rowsPerPage={filters.limit}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={[5, 10, 25, 50]}
            />
          )}

          <Button
            onClick={onClose}
            variant='outlined'
            sx={{ textTransform: 'none' }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialogs */}
      <CreateGroupDialog
        open={openCreateDialog}
        onClose={() => setOpenCreateDialog(false)}
      />

      {selectedGroup && (
        <>
          <EditGroupDialog
            open={openEditDialog}
            group={selectedGroup}
            onClose={() => setOpenEditDialog(false)}
          />
          <DeleteGroupDialog
            open={openDeleteDialog}
            group={selectedGroup}
            onClose={() => setOpenDeleteDialog(false)}
          />
        </>
      )}
    </>
  );
}
