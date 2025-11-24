'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Autocomplete,
  Paper,
  Typography,
  IconButton,
  TablePagination,
  CircularProgress,
} from '@mui/material';
import { Search as SearchIcon, Clear } from '@mui/icons-material';
import TalentCard from './TalentCard';
import Dialog from '@/components/Dialog';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';

export default function ManageTalentsDialog({
  open,
  onClose,
  allowSelection = false,
  onSelect,
  selected,
}) {
  const {
    talentGroup: {
      search: {
        data: talents = [],
        query: talentsQuery,
        filters,
        setFilters,
        count: { data: talentsCount, query: talentsCountQuery },
        setIsSearching,
      },
    },
  } = useRecruiterProvider();

  const [searchInput, setSearchInput] = useState('');

  const isLoading = talentsQuery.status === 'pending';
  const [selectedTalents, setSelectedTalents] = useState([]);
  // const [selectedIds, setSelectedIds] = useState([]);

  // Set selected group when dialog opens
  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedTalents(selected?.length > 0 ? selected : []);
      setIsSearching(true);
    } else {
      setIsSearching(false);
    }

    return () => {
      setIsSearching(false);
    };
  }, [open, setIsSearching, selected]);

  // Extract available skills and locations for filters
  const availableSkills = useMemo(() => {
    if (!talents || talents.length === 0) return [];
    return Array.from(
      new Set(talents.flatMap((t) => t.skills?.map((s) => s.name) || []))
    );
  }, [talents]);

  const availableLocations = useMemo(() => {
    if (!talents || talents.length === 0) return [];
    return Array.from(new Set(talents.map((t) => t.location).filter(Boolean)));
  }, [talents]);

  const handleChangePage = (event, newPage) => {
    setFilters({ page: newPage + 1 });
  };

  const handleChangeRowsPerPage = (event) => {
    setFilters({ page: 1, limit: parseInt(event.target.value, 10) });
  };

  const toggleSelect = (talent) => {
    setSelectedTalents((prev) => {
      const exists = prev.map((t) => t.id).includes(talent.id);
      if (exists) return prev.filter((t) => t.id !== talent.id);
      return [...prev, talent];
    });
  };

  const handleAddSelected = () => {
    if (!onSelect) return;
    onSelect(selectedTalents);
    setSelectedTalents([]);
    onClose();
  };
  return (
    <Dialog
      id='manage-talents-dialog'
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth='lg'
    >
      <DialogTitle>Add Talents</DialogTitle>
      <DialogContent sx={{ pt: 2, pb: 0 }}>
        {/* Search and filter UI (visual-only, no backend/client filtering) */}
        <Box
          sx={{
            position: 'sticky',
            top: 0,
            zIndex: 10,
            backgroundColor: 'background.paper',
            pb: 1,
          }}
        >
          <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
            <TextField
              placeholder='Search by name or email'
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  setFilters({ search: searchInput });
                }
              }}
              size='small'
              sx={{ minWidth: 220, flex: 1 }}
              InputProps={{
                endAdornment: searchInput ? (
                  <IconButton
                    onClick={() => {
                      setSearchInput('');
                      setFilters({ search: '' });
                    }}
                  >
                    <Clear />
                  </IconButton>
                ) : undefined,
              }}
            />

            <Button
              disabled={isLoading || !searchInput}
              variant='contained'
              size='small'
              startIcon={<SearchIcon />}
              onClick={() => setFilters({ search: searchInput })}
              sx={{ textTransform: 'none' }}
            >
              Search
            </Button>
          </Box>

          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 1 }}>
            <Autocomplete
              multiple
              limitTags={3}
              options={availableSkills}
              value={filters.skills || []}
              disableCloseOnSelect
              onChange={(_, v) => {
                setFilters({ skills: v });
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder='Filter skills'
                  size='small'
                />
              )}
              sx={{ minWidth: 220 }}
            />

            <Autocomplete
              multiple
              limitTags={3}
              options={availableLocations}
              value={filters.location || []}
              disableCloseOnSelect
              onChange={(_, v) => {
                setFilters({ location: v });
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder='Filter locations'
                  size='small'
                />
              )}
              sx={{ minWidth: 220 }}
            />
          </Box>
        </Box>

        {/* Results (scrollable) */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
              <CircularProgress />
            </Box>
          ) : talents.length === 0 ? (
            <Paper sx={{ p: 3, textAlign: 'center' }}>
              <Typography>No talents found</Typography>
            </Paper>
          ) : (
            talents.map((t) => (
              <TalentCard
                key={t.id}
                talent={t}
                allowSelection={allowSelection}
                checked={selectedTalents.map((t) => t.id).includes(t.id)}
                onToggleSelect={() => toggleSelect(t)}
              />
            ))
          )}
        </Box>
      </DialogContent>
      <DialogActions
        sx={{
          pr: 2,
          pb: 1,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <TablePagination
          component='div'
          count={talentsCount || 0}
          page={filters.page - 1}
          onPageChange={handleChangePage}
          rowsPerPage={filters.limit}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25]}
        />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            onClick={onClose}
            variant='outlined'
            sx={{ textTransform: 'none' }}
          >
            Close
          </Button>
          {allowSelection && (
            <Button
              onClick={handleAddSelected}
              variant='contained'
              disabled={selectedTalents.length === 0}
              sx={{ textTransform: 'none' }}
            >
              Add Selected
            </Button>
          )}
        </Box>
      </DialogActions>
    </Dialog>
  );
}
