'use client';

import { useState } from 'react';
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
} from '@mui/material';
import { Search as SearchIcon, Clear } from '@mui/icons-material';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import LabelSelect from '@/app/components/LabelSelect';

export default function TalentGroupList({ onClickGroup }) {
  const [searchTerm, setSearchTerm] = useState('');

  const {
    talentGroup: {
      data: talentGroups = [],
      query: talentGroupsQuery,
      filters,
      setFilters,
      count: { data: talentGroupsCount, query: talentGroupsCountQuery },
    },
  } = useRecruiterProvider();

  const isLoading = talentGroupsQuery.status === 'pending'; // Replace with actual loading state

  const handleChangePage = (event, newPage) => {
    setFilters({ page: newPage + 1 });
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
          {/* Labels Filter (UI-only, non-functional) */}
          <Box sx={{ minWidth: 150, flex: { xs: 1, sm: 'none' } }}>
            <LabelSelect
              limitTags={3}
              color='secondary'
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
        </Stack>
      </Box>

      {talentGroupsQuery.isFetching && <LinearProgress color='secondary' />}
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
          <CircularProgress color='secondary' />
        </Box>
      ) : talentGroups.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
          <Typography variant='h6' color='grey.600'>
            No talent groups found
          </Typography>
        </Box>
      ) : (
        talentGroups.map((group) => (
          <Card
            variant='outlined'
            key={group.id}
            sx={{ mb: 1, borderBottomWidth: 4, borderColor: 'secondary.main' }}
          >
            <CardActionArea onClick={() => onClickGroup(group)}>
              <CardContent sx={{ p: 2 }}>
                <Stack
                  direction='row'
                  justifyContent='space-between'
                  alignItems='flex-start'
                  mb={1}
                  spacing={2}
                >
                  <Typography variant='h6'>{group.name}</Typography>
                  <Chip
                    label={`${group.talents.length} Talent${
                      group.talents.length !== 1 ? 's' : ''
                    }`}
                    color='secondary'
                    variant='filled'
                  />
                </Stack>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {group.labels.map((label) => (
                    <Chip
                      key={label.id}
                      label={label.name}
                      size='small'
                      variant='outlined'
                      // color='secondary'
                    />
                  ))}
                </Box>
              </CardContent>
            </CardActionArea>
          </Card>
        ))
      )}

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
          rowsPerPageOptions={[]}
        />
      )}
    </>
  );
}
