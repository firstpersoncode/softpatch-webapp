'use client';

import { Box, Chip, Stack, TextField, InputAdornment } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';

export default function JobFilters({
  departments,
  locations,
  selectedDepartment,
  selectedLocation,
  searchQuery,
  onDepartmentChange,
  onLocationChange,
  onSearchChange,
}) {
  return (
    <Stack spacing={3}>
      <TextField
        fullWidth
        placeholder="Search positions..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        sx={{
          '& .MuiOutlinedInput-root': {
            bgcolor: 'background.paper',
            borderRadius: 2,
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: 'text.secondary' }} />
            </InputAdornment>
          ),
        }}
      />

      <Box>
        <Box sx={{ mb: 1 }}>
          <Chip
            label="All Departments"
            onClick={() => onDepartmentChange('all')}
            color={selectedDepartment === 'all' ? 'primary' : 'default'}
            sx={{ cursor: 'pointer', mr: 1, mb: 1 }}
          />
          {departments.map((dept) => (
            <Chip
              key={dept}
              label={dept}
              onClick={() => onDepartmentChange(dept)}
              color={selectedDepartment === dept ? 'primary' : 'default'}
              sx={{ cursor: 'pointer', mr: 1, mb: 1 }}
            />
          ))}
        </Box>

        <Box>
          <Chip
            label="All Locations"
            onClick={() => onLocationChange('all')}
            color={selectedLocation === 'all' ? 'primary' : 'default'}
            sx={{ cursor: 'pointer', mr: 1, mb: 1 }}
          />
          {locations.map((loc) => (
            <Chip
              key={loc}
              label={loc}
              onClick={() => onLocationChange(loc)}
              color={selectedLocation === loc ? 'primary' : 'default'}
              sx={{ cursor: 'pointer', mr: 1, mb: 1 }}
            />
          ))}
        </Box>
      </Box>
    </Stack>
  );
}
