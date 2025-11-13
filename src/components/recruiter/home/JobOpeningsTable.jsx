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
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  History as HistoryIcon,
  Add as AddIcon,
  Search as SearchIcon,
  MoreVert as MoreVertIcon,
  FilterList as FilterListIcon,
} from '@mui/icons-material';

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
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedWorkSetup, setSelectedWorkSetup] = useState([]);
  const [selectedJobArrangement, setSelectedJobArrangement] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedJobId, setSelectedJobId] = useState(null);

  // Filter jobs based on search and filters
  const filteredJobs = useMemo(() => {
    return mockJobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.frameworks.some((tag) =>
          tag.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.some((tag) => job.frameworks.includes(tag));

      const matchesWorkSetup =
        selectedWorkSetup.length === 0 ||
        selectedWorkSetup.includes(job.workSetup);

      const matchesJobArrangement =
        selectedJobArrangement.length === 0 ||
        selectedJobArrangement.includes(job.jobArrangement);

      const matchesLocation =
        selectedLocation.length === 0 ||
        selectedLocation.includes(job.location);

      return (
        matchesSearch &&
        matchesTags &&
        matchesWorkSetup &&
        matchesJobArrangement &&
        matchesLocation
      );
    });
  }, [
    searchTerm,
    selectedTags,
    selectedWorkSetup,
    selectedJobArrangement,
    selectedLocation,
  ]);

  const paginatedJobs = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredJobs.slice(start, start + rowsPerPage);
  }, [filteredJobs, page, rowsPerPage]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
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
    setPage(0); // Reset to first page when filters change
  };

  const handleMenuOpen = (event, jobId) => {
    setAnchorEl(event.currentTarget);
    setSelectedJobId(jobId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedJobId(null);
  };

  const handleCreateOpening = () => {
    // TODO: Navigate to create opening page
    console.log('Create opening clicked');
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

  const handlePipelineHistory = (jobId) => {
    // TODO: Navigate to pipeline history page
    console.log('Pipeline history for job:', jobId);
    handleMenuClose();
  };

  const handleCreateHiringPipeline = (jobId) => {
    // TODO: Implement create hiring pipeline logic
    console.log('Create hiring pipeline for job:', jobId);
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
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
        }}
      >
        <Typography variant='h5' fontWeight='600' color='grey.900'>
          Job Openings
        </Typography>
        <Button
          variant='contained'
          startIcon={<AddIcon />}
          onClick={handleCreateOpening}
          sx={{ borderRadius: 2 }}
        >
          Create Opening
        </Button>
      </Box>

      {/* Search and Filters */}
      <Box sx={{ mb: 3 }}>
        {/* Search and Filter Row */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            flexWrap: 'wrap',
            mb: 2,
          }}
        >
          {/* Search Box */}
          <TextField
            placeholder='Search jobs...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            size='small'
            sx={{
              minWidth: 300,
              flexGrow: 1,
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

          {/* Filter Icon with Active Indicator */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FilterListIcon
              sx={{
                color:
                  selectedTags.length ||
                  selectedWorkSetup.length ||
                  selectedJobArrangement.length ||
                  selectedLocation.length
                    ? 'primary.main'
                    : 'grey.500',
                fontSize: 20,
              }}
            />
            <Typography
              variant='body2'
              sx={{
                color: 'grey.600',
                fontWeight: 500,
                display: { xs: 'none', sm: 'block' },
              }}
            >
              Filters
            </Typography>
          </Box>
        </Box>

        {/* Compact Filters Row */}
        <Box
          sx={{
            display: 'flex',
            gap: 1.5,
            flexWrap: 'wrap',
            alignItems: 'center',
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
                setPage(0);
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
      </Box>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Frameworks</TableCell>
              <TableCell>Job Title</TableCell>
              <TableCell>Total Candidates</TableCell>
              <TableCell>Hiring Started At</TableCell>
              <TableCell>Hiring Finished At</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredJobs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} sx={{ textAlign: 'center', py: 8 }}>
                  <Typography variant='h6' color='grey.600' sx={{ mb: 2 }}>
                    No openings yet
                  </Typography>
                  <Button
                    variant='contained'
                    startIcon={<AddIcon />}
                    onClick={handleCreateOpening}
                    sx={{ borderRadius: 2 }}
                  >
                    Create Opening
                  </Button>
                </TableCell>
              </TableRow>
            ) : (
              paginatedJobs.map((job) => (
                <TableRow key={job.id} hover>
                  <TableCell>
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: .5,
                        flexWrap: 'wrap',
                      }}
                    >
                      {job.frameworks.slice(0, 2).map((tag) => (
                        <Chip
                          key={tag}
                          label={tag}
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
                    <IconButton
                      onClick={(e) => handleMenuOpen(e, job.id)}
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
      {filteredJobs.length > 0 && (
        <TablePagination
          component='div'
          count={filteredJobs.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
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
          disabled={
            mockJobs.find((job) => job.id === selectedJobId)?.hasActivePipeline
          }
        >
          <ListItemIcon>
            <DeleteIcon fontSize='small' />
          </ListItemIcon>
          Delete Job
        </MenuItemComponent>
      </Menu>
    </>
  );
}
