'use client';

import { useState } from 'react';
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
  Typography,
  TextField,
  Chip,
  Stack,
  CircularProgress,
  TableSortLabel,
  Skeleton,
  IconButton,
  Menu,
  MenuItem as MenuItemComponent,
  ListItemIcon,
  LinearProgress,
} from '@mui/material';
import {
  Search as SearchIcon,
  Clear,
  Add,
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  GitHub,
} from '@mui/icons-material';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import LabelSelect from '@/app/components/LabelSelect';
import FrameworkSelect from '@/app/components/FrameworkSelect';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import DeleteAssessmentDialog from './DeleteAssessmentDialog';

export default function AssessmentTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  const router = useRouter();

  const {
    assessment: {
      data: assessments = [],
      query: assessmentsQuery,
      filters,
      setFilters,
      count: { data: assessmentsCount, query: assessmentsCountQuery },
    },
  } = useRecruiterProvider();

  const isLoading = assessmentsQuery.status === 'pending';

  const handleChangePage = (event, newPage) => {
    setFilters({ page: newPage + 1 });
  };

  const handleChangeRowsPerPage = (event) => {
    setFilters({ page: 1, limit: parseInt(event.target.value, 10) });
  };

  const handleMenuOpen = (e, assessment) => {
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
    setSelectedAssessment(assessment);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedAssessment(null);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    router.push(`/recruiter/assessment/${selectedAssessment.id}`);
    handleMenuClose();
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    setOpenDeleteDialog(true);
    // handleMenuClose();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const hasActiveFilters =
    filters.labels?.length > 0 || filters.frameworks?.length > 0;

  return (
    <>
      {/* Search and Filters */}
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
            flex: 1,
          }}
        >
          <TextField
            placeholder='Search assessments...'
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
          startIcon={isLoading ? <CircularProgress size={20} /> : <Add />}
          LinkComponent={Link}
          href='/recruiter/assessment/create'
          size='large'
          disabled={isLoading}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            order: { xs: 0, sm: 1 },
            fontSize: '1rem',
          }}
        >
          Create Assessment
        </Button>
      </Box>

      {/* Filter Controls */}
      <Box
        sx={{
          display: 'flex',
          gap: 1.5,
          flexWrap: 'wrap',
          alignItems: 'center',
          mb: 2,
        }}
      >
        {/* Labels Filter */}
        <Box sx={{ minWidth: 250, flex: { xs: 1, sm: 'none' } }}>
          <LabelSelect
            limitTags={3}
            value={filters.labels || []}
            placeholder='Labels'
            disableCloseOnSelect
            onChange={(_, v) => setFilters({ labels: v, page: 1 })}
            textFieldProps={{
              size: 'small',
              placeholder: 'Labels',
            }}
          />
        </Box>

        {/* Frameworks Filter */}
        <Box sx={{ minWidth: 250, flex: { xs: 1, sm: 'none' } }}>
          <FrameworkSelect
            limitTags={3}
            value={filters.frameworks || []}
            placeholder='Frameworks'
            disableCloseOnSelect
            onChange={(_, v) => setFilters({ frameworks: v, page: 1 })}
            textFieldProps={{
              size: 'small',
              placeholder: 'Frameworks',
            }}
          />
        </Box>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button
            variant='text'
            size='small'
            onClick={() => {
              setFilters({ labels: [], frameworks: [], page: 1 });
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
        {assessmentsQuery.isFetching && <LinearProgress />}
        <Table sx={{ opacity: assessmentsQuery.isFetching ? 0.5 : 1 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontSize: '.85rem', fontWeight: 600 }}>
                <TableSortLabel
                  active={filters.sortBy === 'title'}
                  direction={filters.sortBy === 'title' ? filters.sort : 'asc'}
                  onClick={() =>
                    setFilters({
                      sortBy: 'title',
                      sort:
                        filters.sortBy === 'title' && filters.sort === 'asc'
                          ? 'desc'
                          : 'asc',
                    })
                  }
                >
                  Title
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontSize: '.85rem', fontWeight: 600 }}>
                <TableSortLabel
                  active={filters.sortBy === 'level'}
                  direction={filters.sortBy === 'level' ? filters.sort : 'asc'}
                  onClick={() =>
                    setFilters({
                      sortBy: 'level',
                      sort:
                        filters.sortBy === 'level' && filters.sort === 'asc'
                          ? 'desc'
                          : 'asc',
                    })
                  }
                >
                  Level
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontSize: '.85rem', fontWeight: 600 }}>
                Frameworks
              </TableCell>
              <TableCell sx={{ fontSize: '.85rem', fontWeight: 600 }}>
                Labels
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
              <TableCell sx={{ fontSize: '.85rem', fontWeight: 600 }} />
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} sx={{ textAlign: 'center', py: 8 }}>
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : assessments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} sx={{ textAlign: 'center', py: 8 }}>
                  <Typography variant='h6' color='grey.600' sx={{ mb: 2 }}>
                    No assessments found
                  </Typography>
                  <Typography variant='body2' color='grey.500'>
                    {hasActiveFilters || filters.search
                      ? 'Try adjusting your filters or search term'
                      : 'Create your first assessment to get started'}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              assessments.map((assessment) => (
                <TableRow
                  key={assessment.id}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedAssessment(assessment);
                    router.push(`/recruiter/assessment/${assessment.id}`);
                  }}
                >
                  <TableCell>
                    <Typography fontWeight='500' sx={{ fontSize: '.95rem' }}>
                      {assessment.title}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={assessment.level || 'N/A'}
                      size='small'
                      color='primary'
                      variant='outlined'
                      sx={{ fontWeight: 600, textTransform: 'capitalize' }}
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
                      {assessment.frameworks
                        ?.sort((a, b) => b.name.localeCompare(a.name))
                        .slice(0, 2)
                        .map((framework) => (
                          <Chip
                            key={framework.id}
                            label={framework.name}
                            size='small'
                            variant='outlined'
                            sx={{
                              fontSize: '.75rem',
                              backgroundColor: 'primary.50',
                              borderColor: 'primary.200',
                            }}
                          />
                        ))}
                      {assessment.frameworks?.length > 2 && (
                        <Chip
                          label={`+${assessment.frameworks.length - 2}`}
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
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 0.5,
                        flexWrap: 'wrap',
                      }}
                    >
                      {assessment.labels?.slice(0, 2).map((label) => (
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
                      {assessment.labels?.length > 2 && (
                        <Chip
                          label={`+${assessment.labels.length - 2}`}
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
                    <Typography sx={{ fontSize: '.9rem', color: 'grey.700' }}>
                      {formatDate(assessment.created_at)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <IconButton
                      onClick={(e) => handleMenuOpen(e, assessment)}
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
        <MenuItemComponent onClick={handleEdit}>
          <ListItemIcon>
            <EditIcon fontSize='small' />
          </ListItemIcon>
          Edit
        </MenuItemComponent>
        {selectedAssessment?.repository?.html_url && (
          <Link href={selectedAssessment.repository.html_url} target='_blank'>
            <MenuItemComponent>
              <ListItemIcon>
                <GitHub fontSize='small' />
              </ListItemIcon>
              Repository
            </MenuItemComponent>
          </Link>
        )}
        <MenuItemComponent onClick={handleDelete}>
          <ListItemIcon>
            <DeleteIcon fontSize='small' color='error' />
          </ListItemIcon>
          <Typography color='error.main'>Delete</Typography>
        </MenuItemComponent>
      </Menu>

      {/* Delete Dialog */}
      {selectedAssessment && (
        <DeleteAssessmentDialog
          open={openDeleteDialog}
          assessment={selectedAssessment}
          onClose={() => {
            setOpenDeleteDialog(false);
            handleMenuClose();
          }}
        />
      )}

      {/* Pagination */}
      {!assessmentsCount || assessmentsCountQuery.status === 'pending' ? (
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Skeleton width={250} height={50} />
        </Box>
      ) : (
        <TablePagination
          component='div'
          count={assessmentsCount}
          page={filters.page - 1}
          onPageChange={handleChangePage}
          rowsPerPage={filters.limit}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      )}
    </>
  );
}
