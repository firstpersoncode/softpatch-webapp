'use client';

import { Box, Chip } from '@mui/material';

export default function TagFilters({ tags, selectedTag, onTagChange }) {
  return (
    <Box
      sx={{
        mb: 5,
        display: 'flex',
        gap: 1,
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}
    >
      <Chip
        label="All Stories"
        onClick={() => onTagChange('all')}
        color={selectedTag === 'all' ? 'primary' : 'default'}
        sx={{ cursor: 'pointer' }}
      />
      {tags.map((tag) => (
        <Chip
          key={tag}
          label={tag}
          onClick={() => onTagChange(tag)}
          color={selectedTag === tag ? 'primary' : 'default'}
          sx={{ cursor: 'pointer' }}
        />
      ))}
    </Box>
  );
}
