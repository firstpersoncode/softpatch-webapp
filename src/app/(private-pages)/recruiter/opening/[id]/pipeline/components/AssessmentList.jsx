'use client';

import { useEffect, useState } from 'react';
import {
  Box,
  TablePagination,
  Button,
  IconButton,
  Typography,
  TextField,
  Chip,
  Stack,
  CircularProgress,
  Skeleton,
  LinearProgress,
  Card,
  CardActionArea,
  CardContent,
  Radio,
} from '@mui/material';
import { Search as SearchIcon, Clear } from '@mui/icons-material';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import LabelSelect from '@/app/components/LabelSelect';
import FrameworkSelect from '@/app/components/FrameworkSelect';

export default function AssessmentList({ onClickAssessment, selected }) {
  const [searchTerm, setSearchTerm] = useState('');

  const {
    assessment: {
      data: assessments = [],
      query: assessmentsQuery,
      filters,
      setFilters,
      count: { data: assessmentsCount, query: assessmentsCountQuery },
      setIsReady,
    },
  } = useRecruiterProvider();

  const isLoading = assessmentsQuery.status === 'pending'; // Replace with actual loading state

  const handleChangePage = (event, newPage) => {
    setFilters({ page: newPage + 1 });
  };

  useEffect(() => {
    setIsReady(true);
  }, [setIsReady]);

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
            color='secondary'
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

        <Stack direction='row' spacing={2} alignItems='center'>
          <Box sx={{ minWidth: 150, flex: { xs: 1, sm: 'none' } }}>
            <LabelSelect
              color='secondary'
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

          <Box sx={{ minWidth: 150, flex: { xs: 1, sm: 'none' } }}>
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
        </Stack>
      </Box>

      {assessmentsQuery.isFetching && <LinearProgress color='secondary' />}
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
          <CircularProgress color='secondary' />
        </Box>
      ) : assessments.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
          <Typography variant='h6' color='grey.600'>
            No assessments found
          </Typography>
        </Box>
      ) : (
        assessments.map((assessment) => (
          <Card
            key={assessment.id}
            variant={selected?.id === assessment.id ? 'outlined' : 'elevation'}
            sx={{
              mb: 1,
              borderWidth: selected?.id === assessment.id ? 1 : 0,
              borderBottomWidth: selected?.id === assessment.id ? 4 : 0,
              borderColor: 'secondary.main',
            }}
          >
            <CardActionArea
              onClick={() => {
                onClickAssessment(
                  selected?.id === assessment.id ? null : assessment
                );
              }}
            >
              <CardContent sx={{ p: 2 }}>
                <Stack direction='row' gap={2} alignItems='center'>
                  <Radio color='secondary' checked={selected?.id === assessment.id} />
                  <Box sx={{ flex: 1 }}>
                    <Stack
                      direction='row'
                      justifyContent='space-between'
                      alignItems='flex-start'
                      spacing={2}
                    >
                      <Typography variant='h6'>{assessment.title}</Typography>
                      <Chip
                        label={assessment.level}
                        color='secondary'
                        variant='filled'
                      />
                    </Stack>
                    {assessment.labels?.length > 0 && (
                      <Box
                        sx={{
                          mt: 1,
                          display: 'flex',
                          gap: 1,
                          flexWrap: 'wrap',
                        }}
                      >
                        {assessment.labels.map((label) => (
                          <Chip
                            key={label.id}
                            label={label.name}
                            size='small'
                            variant='outlined'
                            // color='secondary'
                          />
                        ))}
                      </Box>
                    )}
                  </Box>
                </Stack>
              </CardContent>
            </CardActionArea>
          </Card>
        ))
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
          rowsPerPageOptions={[]}
        />
      )}
    </>
  );
}
