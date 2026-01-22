'use client';

import { Box, Chip } from '@mui/material';

export default function CategoryFilters({
  categories,
  selectedCategory,
  onCategoryChange,
}) {
  return (
    <Box sx={{ mb: 4, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
      <Chip
        label="All"
        onClick={() => onCategoryChange('all')}
        color={selectedCategory === 'all' ? 'primary' : 'default'}
        sx={{ cursor: 'pointer' }}
      />
      {categories.map((category) => (
        <Chip
          key={category.id}
          icon={category.icon}
          label={category.title}
          onClick={() => onCategoryChange(category.id)}
          color={selectedCategory === category.id ? 'primary' : 'default'}
          sx={{ cursor: 'pointer' }}
        />
      ))}
    </Box>
  );
}
