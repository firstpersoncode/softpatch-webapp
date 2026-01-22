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
  Dialog as MuiDialog,
  DialogTitle,
  DialogContent,
  CircularProgress,
  Skeleton,
  Autocomplete,
  TableSortLabel,
  Collapse,
  useMediaQuery,
  useTheme,
  Badge,
  LinearProgress,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Search as SearchIcon,
  MoreVert as MoreVertIcon,
  DoneAllOutlined,
  Clear,
  FilterList,
  Warning,
} from '@mui/icons-material';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import { useDeleteOpening } from '@/app/api/recruiter/opening';
import {
  useCreateOpeningPipeline,
  useFinishOpeningPipeline,
} from '@/app/api/recruiter/opening-pipeline';
import FrameworkSelect from '@/app/components/FrameworkSelect';
import { WORK_SETUP, JOB_ARRANGEMENTS } from '@/app/utils/constants';
import { COUNTRIES } from '@/app/utils/countries';
import Dialog from '@/app/components/Dialog';
import LabelSelect from '@/app/components/LabelSelect';
import OpeningPipelineForm from './OpeningPipelineForm';

export default function JobOpeningsTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedOpeningId, setSelectedOpeningId] = useState(null);
  const [openCreateOpening, setOpenCreateOpening] = useState(false);
  const [openFilters, setOpenFilters] = useState(true);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [openFinishPipelineDialog, setOpenFinishPipelineDialog] =
    useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const router = useRouter();
  const {
    opening: {
      data: _openings,
      query: openingQuery,
      filters,
      setFilters,
      count: { data: openingsCount, query: openingsCountQuery },
    },
  } = useRecruiterProvider();

  const createOpeningPipeline = useCreateOpeningPipeline();
  const finishOpeningPipeline = useFinishOpeningPipeline();
  const deleteOpening = useDeleteOpening();

  const isLoading =
    openingQuery.status === 'pending' ||
    openingsCountQuery.status === 'pending';

  const openings = useMemo(() => {
    if (!_openings?.length) return [];
    return _openings.map((opening) => {
      const currentPipeline = opening.pipelines?.find(
        (pipeline) => !pipeline.finished_at
      );
      const isActive = !!currentPipeline;
      const totalCandidates = currentPipeline
        ? currentPipeline.candidates.length
        : 0;
      const status = isActive ? 'Active' : 'Completed';
      return {
        ...opening,
        pipelineId: currentPipeline ? currentPipeline.id : null,
        totalCandidates,
        pipelineStartedAt: currentPipeline ? currentPipeline.start_date : null,
        isActive,
        status,
      };
    });
  }, [_openings]);

  const selectedOpening = useMemo(() => {
    return openings.find((job) => job.id === selectedOpeningId);
  }, [openings, selectedOpeningId]);

  const handleChangePage = (event, newPage) => {
    setFilters({ page: newPage + 1 });
  };

  const handleChangeRowsPerPage = (event) => {
    setFilters({ page: 1, limit: parseInt(event.target.value, 10) });
  };

  const handleMenuOpen = (event, openingId) => {
    setAnchorEl(event.currentTarget);
    setSelectedOpeningId(openingId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedOpeningId(null);
  };

  const handleEditOpening = (openingId) => {
    router.push(`/recruiter/opening/${openingId}`);
    handleMenuClose();
  };

  const handleDeleteOpening = () => {
    setOpenDeleteDialog(true);
  };

  const confirmDeleteOpening = async (openingId) => {
    await deleteOpening.mutateAsync(openingId);
    setOpenDeleteDialog(false);
    handleMenuClose();
  };

  const handleStartOpeningPipeline = () => {
    setOpenCreateOpening(true);
  };

  const handleCreateOpening = async (form, openingId) => {
    await createOpeningPipeline.mutateAsync({
      id: openingId,
      start_date: form.start_date,
      end_date: form.end_date,
    });
    setOpenCreateOpening(false);
    handleMenuClose();
  };

  const handleFinishOpeningPipeline = () => {
    setOpenFinishPipelineDialog(true);
  };

  const confirmFinishPipeline = async ({ pipelineId, openingId }) => {
    if (!pipelineId) return;
    await finishOpeningPipeline.mutateAsync({ pipelineId, openingId });
    setOpenFinishPipelineDialog(false);
    handleMenuClose();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <>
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
            placeholder='Search jobs...'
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
          startIcon={isLoading ? <CircularProgress size={20} /> : <AddIcon />}
          LinkComponent={Link}
          href='/recruiter/opening/create'
          size='large'
          disabled={isLoading}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            order: { xs: 0, sm: 1 },
            fontSize: '1rem',
          }}
        >
          Create Job
        </Button>
      </Box>

      {isMobile && (
        <Badge
          badgeContent={
            openFilters
              ? undefined
              : filters.frameworks.length +
                filters.work_setup.length +
                filters.job_arrangement.length +
                filters.location.length
          }
          color='error'
        >
          <Button
            variant={!openFilters ? 'outlined' : undefined}
            onClick={() => setOpenFilters(!openFilters)}
            sx={{ mb: 2 }}
            startIcon={openFilters ? <Clear /> : <FilterList />}
          >
            Filters
          </Button>
        </Badge>
      )}

      <Collapse in={openFilters || !isMobile}>
        <Box
          sx={{
            display: 'flex',
            gap: 1.5,
            flexWrap: 'wrap',
            alignItems: 'center',
            mb: 2,
          }}
        >
          {/* Frameworks Filter */}
          <Box sx={{ minWidth: 180 }}>
            <FrameworkSelect
              limitTags={3}
              value={filters.frameworks}
              placeholder='Frameworks'
              disableCloseOnSelect
              onChange={(_, v) => setFilters({ frameworks: v })}
              textFieldProps={{
                size: 'small',
                placeholder: 'Frameworks',
              }}
            />
          </Box>

          <Box sx={{ minWidth: 180 }}>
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

          {/* Work Setup Filter */}
          <Box sx={{ minWidth: 180 }}>
            <Autocomplete
              multiple
              limitTags={3}
              options={WORK_SETUP}
              value={filters.work_setup}
              disableClearable
              disableCloseOnSelect
              onChange={(_, v) => setFilters({ work_setup: v })}
              renderInput={(params) => (
                <TextField {...params} placeholder='Work Setup' size='small' />
              )}
              ChipProps={{ color: 'primary' }}
            />
          </Box>

          {/* Job Arrangement Filter */}
          <Box sx={{ minWidth: 180 }}>
            <Autocomplete
              multiple
              limitTags={3}
              options={JOB_ARRANGEMENTS}
              disableClearable
              value={filters.job_arrangement}
              onChange={(_, v) => setFilters({ job_arrangement: v })}
              disableCloseOnSelect
              renderInput={(params) => (
                <TextField {...params} placeholder='Arrangement' size='small' />
              )}
              ChipProps={{ color: 'primary' }}
            />
          </Box>

          {/* Location Filter */}
          <Box sx={{ minWidth: 180 }}>
            <Autocomplete
              multiple
              limitTags={3}
              options={COUNTRIES}
              disableClearable
              value={filters.location}
              onChange={(_, v) => setFilters({ location: v })}
              getOptionLabel={(option) => option.label || option}
              isOptionEqualToValue={(option, value) =>
                option.label === value.label
              }
              disableCloseOnSelect
              renderInput={(params) => (
                <TextField {...params} placeholder='Location' size='small' />
              )}
              ChipProps={{ color: 'primary' }}
            />
          </Box>

          {/* Clear Filters */}
          {(filters.labels.length ||
            filters.frameworks.length ||
            filters.work_setup.length ||
            filters.job_arrangement.length ||
            filters.location.length) > 0 && (
            <Button
              variant='text'
              size='small'
              onClick={() => {
                setFilters({
                  frameworks: [],
                  work_setup: [],
                  job_arrangement: [],
                  location: [],
                });
              }}
              sx={{
                color: 'grey.600',
                fontSize: '0.75rem',
                textTransform: 'none',
                minWidth: 'auto',
                px: 1,
              }}
            >
              Clear all
            </Button>
          )}
        </Box>
      </Collapse>

      {/* Table */}
      <TableContainer component={Paper}>
        {openingQuery.isFetching && <LinearProgress />}
        <Table sx={{ opacity: openingQuery.isFetching ? 0.5 : 1 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontSize: '.75rem' }}>
                <TableSortLabel
                  active={filters.sortBy === 'title'}
                  direction={filters.sortBy === 'title' ? filters.sort : 'asc'}
                  onClick={() => {
                    setFilters({
                      sortBy: 'title',
                      sort:
                        filters.sortBy === 'title' && filters.sort === 'asc'
                          ? 'desc'
                          : 'asc',
                    });
                  }}
                >
                  Job Title
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontSize: '.75rem' }}>
                <TableSortLabel
                  active={filters.sortBy === 'candidates'}
                  direction={
                    filters.sortBy === 'candidates' ? filters.sort : 'asc'
                  }
                  onClick={() => {
                    setFilters({
                      sortBy: 'candidates',
                      sort:
                        filters.sortBy === 'candidates' &&
                        filters.sort === 'asc'
                          ? 'desc'
                          : 'asc',
                    });
                  }}
                >
                  Candidates
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontSize: '.75rem' }}>Frameworks</TableCell>
              <TableCell sx={{ fontSize: '.75rem' }}>
                <TableSortLabel
                  active={filters.sortBy === 'start_date'}
                  direction={
                    filters.sortBy === 'start_date' ? filters.sort : 'asc'
                  }
                  onClick={() => {
                    setFilters({
                      sortBy: 'start_date',
                      sort:
                        filters.sortBy === 'start_date' &&
                        filters.sort === 'asc'
                          ? 'desc'
                          : 'asc',
                    });
                  }}
                >
                  Started
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontSize: '.75rem' }}>
                <TableSortLabel
                  active={filters.sortBy === 'status'}
                  direction={filters.sortBy === 'status' ? filters.sort : 'asc'}
                  onClick={() => {
                    setFilters({
                      sortBy: 'status',
                      sort:
                        filters.sortBy === 'status' && filters.sort === 'asc'
                          ? 'desc'
                          : 'asc',
                    });
                  }}
                >
                  Status
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontSize: '.75rem' }}>Labels</TableCell>
              <TableCell sx={{ fontSize: '.75rem' }} />
            </TableRow>
          </TableHead>
          <TableBody>
            {openingQuery.status === 'pending' ? (
              <TableRow>
                <TableCell colSpan={7} sx={{ textAlign: 'center', py: 8 }}>
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : openings?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} sx={{ textAlign: 'center', py: 8 }}>
                  <Typography variant='h6' color='grey.600' sx={{ mb: 2 }}>
                    No openings yet
                  </Typography>
                  <Button
                    variant='contained'
                    startIcon={<AddIcon />}
                    // onClick={handleCreateOpening}
                    LinkComponent={Link}
                    href='/recruiter/opening/create'
                    sx={{ borderRadius: 2 }}
                  >
                    Create Opening
                  </Button>
                </TableCell>
              </TableRow>
            ) : (
              openings.map((job) => (
                <TableRow
                  // component='a'
                  // LinkComponent={Link}
                  // href={`/recruiter/opening/${job.id}/pipeline`}
                  // sx={{
                  //   cursor: 'pointer',
                  // }}
                  key={job.id}
                  hover
                  onClick={(e) => {
                    e.stopPropagation();
                    if (job.isActive)
                      router.push(`/recruiter/opening/${job.id}/pipeline`);
                    else {
                      setSelectedOpeningId(job.id);
                      setTimeout(() => {
                        handleStartOpeningPipeline();
                      }, 300);
                    }
                  }}
                  sx={{
                    cursor: 'pointer',
                  }}
                  // onClick={(e) => {
                  //   e.stopPropagation();
                  //   // router.push(`/recruiter/opening/${job.id}/pipeline`);
                  // }}
                >
                  <TableCell>
                    <Typography fontWeight='500'>{job.title}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={job.totalCandidates}
                      size='small'
                      color={job.totalCandidates > 0 ? 'secondary' : 'default'}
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
                      {[...job.frameworks, ...job.optional_frameworks]
                        .sort((a, b) => b.name.localeCompare(a.name))
                        .slice(0, 2)
                        .map((tag) => (
                          <Chip
                            key={tag.name}
                            label={tag.name}
                            size='small'
                            variant='outlined'
                            sx={{
                              fontSize: '.75rem',
                            }}
                          />
                        ))}{' '}
                      {[...job.frameworks, ...job.optional_frameworks].length >
                        2 && (
                        <Chip
                          label={`+${
                            [...job.frameworks, ...job.optional_frameworks]
                              .length - 2
                          } more`}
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
                  <TableCell>{formatDate(job.pipelineStartedAt)}</TableCell>
                  <TableCell>
                    <Chip
                      label={job.status}
                      size='small'
                      sx={{
                        bgcolor:
                          job.status === 'Active'
                            ? 'info.main'
                            : job.status === 'Completed'
                            ? 'success.main'
                            : '#ccc',
                        color: job.status !== 'Inactive' ? '#fff' : 'grey.800',
                        fontWeight: 600,
                      }}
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
                      {job.labels.slice(0, 2).map((tag) => (
                        <Chip
                          key={tag.name}
                          label={tag.name}
                          size='small'
                          variant='outlined'
                          sx={{
                            fontSize: '.75rem',
                          }}
                        />
                      ))}{' '}
                      {job.labels.length > 2 && (
                        <Chip
                          label={`+${job.labels.length - 2} more`}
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
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        handleMenuOpen(e, job.id);
                      }}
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

      {/* Pagination */}
      {!openingsCount || openingsCountQuery.status === 'pending' ? (
        <Box sx={{ mt: 1, display: 'flex', justifyContent: 'flex-end' }}>
          <Skeleton width={250} height={50} />
        </Box>
      ) : (
        <TablePagination
          component='div'
          count={openingsCount}
          page={filters.page - 1}
          onPageChange={handleChangePage}
          rowsPerPage={filters.limit}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      )}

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
        <MenuItemComponent onClick={() => handleEditOpening(selectedOpeningId)}>
          <ListItemIcon>
            <EditIcon fontSize='small' />
          </ListItemIcon>
          Edit Job
        </MenuItemComponent>

        {selectedOpening?.isActive ? (
          <>
            <Link href={`/recruiter/opening/${selectedOpeningId}/pipeline`}>
              <MenuItemComponent>
                <ListItemIcon>
                  <FilterList fontSize='small' />
                </ListItemIcon>
                Opening Pipeline
              </MenuItemComponent>
            </Link>

            <MenuItemComponent
              onClick={handleFinishOpeningPipeline}
              // disabled={!openings.find((job) => job.id === selectedOpeningId)?.isActive}
            >
              <ListItemIcon>
                <DoneAllOutlined fontSize='small' color='success' />
              </ListItemIcon>
              <Typography color='success.main'>Finish Opening</Typography>
            </MenuItemComponent>
          </>
        ) : (
          <MenuItemComponent
            onClick={handleStartOpeningPipeline}
            // disabled={!openings.find((job) => job.id === selectedOpeningId)?.isActive}
          >
            <ListItemIcon>
              <AddIcon fontSize='small' color='info' />
            </ListItemIcon>
            <Typography color='info.main'>Create Opening</Typography>
          </MenuItemComponent>
        )}

        <MenuItemComponent
          onClick={handleDeleteOpening}
          disabled={selectedOpening?.isActive}
        >
          <ListItemIcon>
            <DeleteIcon fontSize='small' color='error' />
          </ListItemIcon>
          <Typography color='error.main'>Delete Job</Typography>
        </MenuItemComponent>
      </Menu>

      <Dialog
        id='create-opening-dialog'
        open={openCreateOpening}
        onClose={() => setOpenCreateOpening(false)}
        maxWidth='sm'
        fullWidth
      >
        <DialogTitle>Start Opening</DialogTitle>
        <DialogContent>
          {selectedOpeningId && (
            <OpeningPipelineForm
              onSubmit={(form) => {
                handleCreateOpening(form, selectedOpeningId);
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      <MuiDialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
        maxWidth='xs'
        fullWidth
        PaperProps={{
          elevation: 2,
          sx: { borderRadius: 2 },
        }}
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Warning color='error' />
            Confirm Delete
          </Box>
        </DialogTitle>
        <DialogContent sx={{ pt: 3, pb: 4 }}>
          <Typography sx={{ mb: 3 }}>
            Are you sure you want to delete this job opening? This action cannot
            be undone.
          </Typography>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 2,
            }}
          >
            <Button
              variant='outlined'
              onClick={() => setOpenDeleteDialog(false)}
              sx={{ textTransform: 'none' }}
            >
              Cancel
            </Button>
            <Button
              variant='contained'
              color='error'
              onClick={() => confirmDeleteOpening(selectedOpeningId)}
              sx={{ textTransform: 'none' }}
            >
              Delete
            </Button>
          </Box>
        </DialogContent>
      </MuiDialog>

      <MuiDialog
        open={openFinishPipelineDialog}
        onClose={() => setOpenFinishPipelineDialog(false)}
        maxWidth='xs'
        fullWidth
        PaperProps={{
          elevation: 2,
          sx: { borderRadius: 2 },
        }}
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Warning color='success' />
            Confirm Finish Pipeline
          </Box>
        </DialogTitle>
        <DialogContent sx={{ pt: 3, pb: 4 }}>
          <Typography sx={{ mb: 3 }}>
            Are you sure you want to finish this pipeline? This action cannot be
            undone.
          </Typography>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 2,
            }}
          >
            <Button
              variant='outlined'
              onClick={() => setOpenFinishPipelineDialog(false)}
              sx={{ textTransform: 'none' }}
            >
              Cancel
            </Button>
            <Button
              variant='contained'
              onClick={() =>
                confirmFinishPipeline({
                  pipelineId: selectedOpening?.pipelineId,
                  openingId: selectedOpeningId,
                })
              }
              sx={{ textTransform: 'none' }}
            >
              Finish
            </Button>
          </Box>
        </DialogContent>
      </MuiDialog>
    </>
  );
}
