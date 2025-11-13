'use client';

import React, { useState, useMemo } from 'react';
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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Stack,
  OutlinedInput,
  ListItemText,
  Checkbox,
  Menu,
  MenuList,
  MenuItem as MenuItemComponent,
  ListItemIcon,
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  CircularProgress,
  Skeleton,
  Autocomplete,
  Popper,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  History as HistoryIcon,
  Add as AddIcon,
  Search as SearchIcon,
  MoreVert as MoreVertIcon,
  FilterList as FilterListIcon,
  DoneAllOutlined,
} from '@mui/icons-material';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import LabeledInput from '@/components/LabeledInput';
import { DatePicker } from '@mui/x-date-pickers';
import {
  useCreateOpeningPipeline,
  useFinishOpening,
} from '@/services/recruiter/opening';

// Mock data for demonstration
const mockJobs = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    frameworks: ['React', 'TypeScript', 'Next.js'],
    createdAt: '2025-01-15',
    totalCandidates: 23,
    pipelineStartedAt: '2025-01-20',
    pipelineFinishedAt: null,
    workSetup: 'Remote',
    jobArrangement: 'Full-time',
    location: 'San Francisco, CA',
    hasActivePipeline: true,
  },
  {
    id: 2,
    title: 'Full Stack Engineer',
    frameworks: ['Node.js', 'React', 'MongoDB'],
    createdAt: '2025-01-10',
    totalCandidates: null,
    pipelineStartedAt: null,
    pipelineFinishedAt: null,
    workSetup: 'Hybrid',
    jobArrangement: 'Full-time',
    location: 'New York, NY',
    hasActivePipeline: false,
  },
  {
    id: 3,
    title: 'DevOps Engineer',
    frameworks: ['AWS', 'Docker', 'Kubernetes'],
    createdAt: '2025-01-05',
    totalCandidates: 15,
    pipelineStartedAt: '2025-01-12',
    pipelineFinishedAt: '2025-01-25',
    workSetup: 'On-site',
    jobArrangement: 'Contract',
    location: 'Austin, TX',
    hasActivePipeline: false,
  },
];

// Filter options
const tagOptions = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'MongoDB',
  'AWS',
  'Docker',
  'Kubernetes',
  'Python',
  'Java',
];
const workSetupOptions = ['Remote', 'Hybrid', 'On-site'];
const jobArrangementOptions = [
  'Full-time',
  'Part-time',
  'Contract',
  'Freelance',
];
const locationOptions = [
  'San Francisco, CA',
  'New York, NY',
  'Austin, TX',
  'Seattle, WA',
  'Boston, MA',
];

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

export default function JobOpeningsTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedWorkSetup, setSelectedWorkSetup] = useState([]);
  const [selectedJobArrangement, setSelectedJobArrangement] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [openCreateOpening, setOpenCreateOpening] = useState(false);
  const router = useRouter();
  const {
    opening: {
      data: _openings,
      query: openingQuery,
      filters,
      setFilters,
      count: { data: openingsCount, query: openingsCountQuery },
      inactive: { data: inactiveOpenings, query: inactiveOpeningsQuery },
    },
  } = useRecruiterProvider();

  const createOpeningPipeline = useCreateOpeningPipeline();
  const finishOpening = useFinishOpening();

  const isLoading =
    openingQuery.status === 'pending' ||
    openingsCountQuery.status === 'pending' ||
    inactiveOpeningsQuery.status === 'pending';

  const openings = useMemo(() => {
    if (!_openings?.length) return [];
    return _openings.map((opening) => {
      const currentPipeline = opening.pipelines?.[0];
      const isActive = !!currentPipeline && !currentPipeline.finished_at;
      const totalCandidates = currentPipeline
        ? currentPipeline.candidates.length
        : 0;
      const status = !currentPipeline
        ? 'Inactive'
        : isActive
        ? 'Active'
        : 'Completed';
      return {
        ...opening,
        totalCandidates,
        pipelineStartedAt: currentPipeline ? currentPipeline.start_date : null,
        pipelineFinishedAt: currentPipeline
          ? isActive
            ? currentPipeline.end_date
            : currentPipeline.finished_at
          : null,
        isActive,
        status,
      };
    });
  }, [_openings]);

  const handleChangePage = (event, newPage) => {
    setFilters({ page: newPage + 1 });
  };

  const handleChangeRowsPerPage = (event) => {
    setFilters({ page: 1, limit: parseInt(event.target.value, 10) });
  };

  const handleFilterChange = (filterType, value) => {
    switch (filterType) {
      case 'frameworks':
        setSelectedTags(value);
        break;
      case 'workSetup':
        setSelectedWorkSetup(value);
        break;
      case 'jobArrangement':
        setSelectedJobArrangement(value);
        break;
      case 'location':
        setSelectedLocation(value);
        break;
    }
  };

  const handleMenuOpen = (event, jobId) => {
    setAnchorEl(event.currentTarget);
    setSelectedJobId(jobId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedJobId(null);
  };

  const handleEditJob = (jobId) => {
    // TODO: Navigate to edit job page
    console.log('Edit job:', jobId);
    handleMenuClose();
  };

  const handleDeleteJob = (jobId) => {
    // TODO: Implement delete job logic
    console.log('Delete job:', jobId);
    handleMenuClose();
  };

  const handleFinishJob = async (jobId) => {
    await finishOpening.mutateAsync(jobId);
    handleMenuClose();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  const renderMultiSelect = (label, value, options, onChange, filterType) => (
    <FormControl
      size='small'
      sx={{
        minWidth: 160,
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
    >
      <InputLabel size='small'>{label}</InputLabel>
      <Select
        multiple
        size='small'
        value={value}
        onChange={(e) => onChange(filterType, e.target.value)}
        input={<OutlinedInput label={label} size='small' />}
        renderValue={(selected) =>
          selected.length === 0 ? (
            <Typography variant='body2' color='grey.500'>
              {label}
            </Typography>
          ) : (
            <Typography variant='body2' color='primary.main'>
              {selected.length} selected
            </Typography>
          )
        }
        MenuProps={{
          PaperProps: {
            style: {
              maxHeight: 200,
              borderRadius: 12,
              marginTop: 4,
            },
          },
        }}
      >
        {options.map((option) => (
          <MenuItem key={option} value={option} sx={{ py: 0.5 }}>
            <Checkbox
              checked={value.indexOf(option) > -1}
              size='small'
              sx={{ mr: 1 }}
            />
            <ListItemText
              primary={option}
              primaryTypographyProps={{ variant: 'body2' }}
            />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );

  return (
    <>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: { xs: 'flex-end', sm: 'space-between' },
          alignItems: 'center',
          flexWrap: 'wrap',
          mt: { xs: 6, sm: 0 },
          mb: 2,
          gap: 2,
        }}
      >
        <TextField
          placeholder='Search jobs...'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          size='small'
          sx={{
            order: { xs: 1, sm: 0 },
            minWidth: { xs: '100%', sm: 300 },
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
            startAdornment: <SearchIcon sx={{ color: 'grey.500', mr: 1 }} />,
          }}
        />

        <Button
          variant='contained'
          startIcon={isLoading ? <CircularProgress size={20} /> : <AddIcon />}
          //   onClick={handleCreateOpening}
          //   LinkComponent={Link}
          //   href='/recruiter/opening/create'
          disabled={isLoading}
          onClick={() => {
            if (inactiveOpenings?.length > 0) {
              setOpenCreateOpening(true);
            } else {
              router.push('/recruiter/opening/create');
            }
          }}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            order: { xs: 0, sm: 1 },
          }}
        >
          Create Opening
        </Button>
      </Box>

      <Box
        sx={{
          display: 'flex',
          gap: 1.5,
          flexWrap: 'wrap',
          alignItems: 'center',
          mb: 2,
        }}
      >
        {renderMultiSelect(
          'Frameworks',
          selectedTags,
          tagOptions,
          handleFilterChange,
          'frameworks'
        )}
        {renderMultiSelect(
          'Work Setup',
          selectedWorkSetup,
          workSetupOptions,
          handleFilterChange,
          'workSetup'
        )}
        {renderMultiSelect(
          'Arrangement',
          selectedJobArrangement,
          jobArrangementOptions,
          handleFilterChange,
          'jobArrangement'
        )}
        {renderMultiSelect(
          'Location',
          selectedLocation,
          locationOptions,
          handleFilterChange,
          'location'
        )}

        {/* Clear Filters */}
        {(selectedTags.length ||
          selectedWorkSetup.length ||
          selectedJobArrangement.length ||
          selectedLocation.length) > 0 && (
          <Button
            variant='text'
            size='small'
            onClick={() => {
              setSelectedTags([]);
              setSelectedWorkSetup([]);
              setSelectedJobArrangement([]);
              setSelectedLocation([]);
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

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontSize: '.75rem' }}>Frameworks</TableCell>
              <TableCell sx={{ fontSize: '.75rem' }}>Job Title</TableCell>
              <TableCell sx={{ fontSize: '.75rem' }}>Candidates</TableCell>
              <TableCell sx={{ fontSize: '.75rem' }}>Started</TableCell>
              <TableCell sx={{ fontSize: '.75rem' }}>Finished</TableCell>
              <TableCell sx={{ fontSize: '.75rem' }}>Status</TableCell>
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
                  component='a'
                  LinkComponent={Link}
                  href={`/recruiter/opening/${job.id}/pipeline`}
                  sx={{
                    cursor: 'pointer',
                  }}
                  key={job.id}
                  hover
                  onClick={(e) => {
                    e.stopPropagation();
                    // router.push(`/recruiter/opening/${job.id}/pipeline`);
                  }}
                >
                  <TableCell>
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 0.5,
                        flexWrap: 'wrap',
                      }}
                    >
                      {job.frameworks.slice(0, 2).map((tag) => (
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
                      {job.frameworks.length > 2 && (
                        <Chip
                          label={`+${job.frameworks.length - 2} more`}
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
                    <Typography fontWeight='500'>{job.title}</Typography>
                  </TableCell>
                  <TableCell>{job.totalCandidates || 0}</TableCell>
                  <TableCell>{formatDate(job.pipelineStartedAt)}</TableCell>
                  <TableCell>{formatDate(job.pipelineFinishedAt)}</TableCell>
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
        <MenuItemComponent onClick={() => handleEditJob(selectedJobId)}>
          <ListItemIcon>
            <EditIcon fontSize='small' />
          </ListItemIcon>
          Edit Job
        </MenuItemComponent>
        <MenuItemComponent
          onClick={() => handleDeleteJob(selectedJobId)}
          disabled={openings.find((job) => job.id === selectedJobId)?.isActive}
        >
          <ListItemIcon>
            <DeleteIcon fontSize='small' />
          </ListItemIcon>
          Delete Job
        </MenuItemComponent>
        <MenuItemComponent
          onClick={() => handleFinishJob(selectedJobId)}
          disabled={!openings.find((job) => job.id === selectedJobId)?.isActive}
        >
          <ListItemIcon>
            <DoneAllOutlined fontSize='small' />
          </ListItemIcon>
          Finish Job
        </MenuItemComponent>
      </Menu>

      <Dialog
        open={openCreateOpening}
        onClose={() => setOpenCreateOpening(false)}
        maxWidth='sm'
        fullWidth
      >
        {/* Create Opening Form - To be implemented */}
        <DialogTitle>Create Job Opening</DialogTitle>
        <DialogContent>
          <OpeningPipelineForm
            openings={inactiveOpenings}
            onSubmit={async (form) => {
              await createOpeningPipeline.mutateAsync({
                id: form.company.value,
                start_date: form.start_date,
                end_date: form.end_date,
              });
              setOpenCreateOpening(false);
            }}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}

function OpeningPipelineForm({ onSubmit, openings = [] }) {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    company: null,
    start_date: null,
    end_date: null,
  });
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validation = () => {
    const newErrors = {};

    if (!form.company) {
      newErrors.company = 'Job opening is required';
    }

    if (!form.start_date) {
      newErrors.start_date = 'Start date is required';
    }

    if (form.end_date && new Date(form.end_date) < new Date(form.start_date)) {
      newErrors.end_date = 'End date cannot be before start date';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (validation()) {
      setSubmitting(true);
      await onSubmit(form);
      setSubmitting(false);
    }
  };

  return (
    <>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <LabeledInput label='Select Job' required>
            <Autocomplete
              isOptionEqualToValue={(option, v) => option.value === v}
              getOptionLabel={(option) => option.label ?? option}
              options={openings.map((o) => ({ label: o.title, value: o.id }))}
              onChange={(_, value) => handleChange('company', value)}
              disableClearable
              value={form.company}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  error={Boolean(errors.company)}
                  helperText={errors.company}
                />
              )}
              slots={{
                popper: (props) => {
                  return (
                    <Popper {...props}>
                      {props.children}
                      <Paper sx={{ p: 1, bgcolor: 'background.paper' }}>
                        <Button
                          fullWidth
                          variant='outlined'
                          size='small'
                          LinkComponent={Link}
                          href='/recruiter/opening/create'
                          sx={{ textTransform: 'none' }}
                          startIcon={<AddIcon />}
                          onMouseDown={(e) => {
                            e.defaultMuiPrevented = true;
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                        >
                          Create New Job Opening
                        </Button>
                      </Paper>
                    </Popper>
                  );
                },
              }}
            />
          </LabeledInput>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <LabeledInput label='Started at' required>
            <DatePicker
              value={form.start_date}
              onChange={(v) => {
                if (form.end_date && new Date(v) > new Date(form.end_date)) {
                  handleChange('end_date', null);
                }

                handleChange('start_date', v);
              }}
              minDate={new Date()}
              slotProps={{
                textField: {
                  id: 'start_date',
                  name: 'start_date',
                  fullWidth: true,
                  error: Boolean(errors.start_date),
                  helperText: errors.start_date,
                  size: 'small',
                },
              }}
            />
          </LabeledInput>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <LabeledInput label='Finished at'>
            <DatePicker
              value={form.end_date}
              onChange={(v) => handleChange('end_date', v)}
              minDate={new Date(form.start_date)}
              slotProps={{
                textField: {
                  id: 'end_date',
                  name: 'end_date',
                  fullWidth: true,
                  error: Boolean(errors.end_date),
                  helperText: errors.end_date,
                  size: 'small',
                },
              }}
            />
          </LabeledInput>
        </Grid>
      </Grid>

      <Box
        sx={{
          textAlign: 'right',
          mt: 4,
        }}
      >
        <Button
          variant='contained'
          color='primary'
          onClick={handleSubmit}
          disabled={submitting}
        >
          {submitting ? 'Submitting...' : 'Submit'}
        </Button>
      </Box>
    </>
  );
}
