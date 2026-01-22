'use client';

import { useState, useEffect } from 'react';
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
  LinearProgress,
  Stack,
} from '@mui/material';
import {
  Search as SearchIcon,
  Clear,
  Add,
} from '@mui/icons-material';
import TalentCard from '@/app/components/TalentCard';
import Dialog from '@/app/components/Dialog';
import { useRecruiterProvider } from '@/app/providers/recruiter/RecruiterProvider';
import FrameworkSelect from '@/app/components/FrameworkSelect';
import { COUNTRIES } from '@/app/utils/countries';
import TalentDetails from '@/app/components/TalentDetails';
import InviteTalentDialog from './InviteTalentDialog';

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
      },
    },
  } = useRecruiterProvider();

  const [searchInput, setSearchInput] = useState('');
  const [selectedTalents, setSelectedTalents] = useState([]);

  // for talent details dialog
  const [openTalentDetails, setOpenTalentDetails] = useState(false);
  const [selectedTalent, setSelectedTalent] = useState(null);

  // invite talent
  const [openInviteDialog, setOpenInviteDialog] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelectedTalents(selected?.length > 0 ? selected : []);
  }, [selected]);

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
    <>
      <Dialog
        id='manage-talents-dialog'
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth='md'
      >
        <DialogTitle>
          <Stack
            direction='row'
            alignItems='center'
            justifyContent='space-between'
            spacing={2}
            sx={{ pr: 5 }}
          >
            <Typography variant='h6'>Add Talents</Typography>
            <Button
              startIcon={<Add />}
              variant='outlined'
              size='small'
              sx={{ textTransform: 'none' }}
              onClick={() => setOpenInviteDialog(true)}
            >
              Invite talent
            </Button>
          </Stack>
        </DialogTitle>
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
                disabled={talentsQuery.isFetching || !searchInput}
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
              <Box sx={{ minWidth: 180 }}>
                <FrameworkSelect
                  limitTags={3}
                  value={filters.skills}
                  placeholder='Skills'
                  disableCloseOnSelect
                  onChange={(_, v) => setFilters({ skills: v })}
                  textFieldProps={{
                    size: 'small',
                    placeholder: 'Skills',
                  }}
                />
              </Box>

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
                    <TextField
                      {...params}
                      placeholder='Location'
                      size='small'
                    />
                  )}
                  ChipProps={{ color: 'primary' }}
                />
              </Box>
            </Box>

            {talentsQuery.isFetching && <LinearProgress color='secondary' />}
          </Box>

          {/* Results (scrollable) */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            {talentsQuery.status === 'pending' ? (
              <Paper sx={{ p: 3, textAlign: 'center' }}>
                <Typography>
                  Search for talents using the filters above.
                </Typography>
              </Paper>
            ) : talentsQuery.isFetching ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                <CircularProgress color='secondary' />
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
                  onToggleSelect={(e) => {
                    e.stopPropagation();
                    toggleSelect(t);
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTalent(t);
                    setOpenTalentDetails(true);
                  }}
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
            alignItems: { xs: 'flex-end', sm: 'center' },
            flexDirection: { xs: 'column', sm: 'row' },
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
                color='secondary'
              >
                Add Selected
              </Button>
            )}
          </Box>
        </DialogActions>
      </Dialog>

      <Dialog
        id='talent-details-dialog'
        open={openTalentDetails}
        onClose={() => {
          setOpenTalentDetails(false);
          setSelectedTalent(null);
        }}
        maxWidth='md'
        fullWidth
        PaperProps={{ sx: { borderRadius: 2 } }}
      >
        <DialogTitle>Talent Details</DialogTitle>
        <DialogContent>
          {selectedTalent && <TalentDetails talent={selectedTalent} />}
        </DialogContent>
      </Dialog>

      <InviteTalentDialog
        open={openInviteDialog}
        onClose={() => setOpenInviteDialog(false)}
      />
    </>
  );
}