'use client';

import { Box, Typography, Stack, Chip, TextField, Button } from '@mui/material';

export default function BlogSidebar({
  categories,
  selectedCategory,
  onCategoryChange,
}) {
  return (
    <Box sx={{ position: 'sticky', top: 120 }}>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        Categories
      </Typography>
      <Stack spacing={1}>
        <Chip
          label="All Posts"
          onClick={() => onCategoryChange('all')}
          color={selectedCategory === 'all' ? 'primary' : 'default'}
          sx={{
            cursor: 'pointer',
            justifyContent: 'flex-start',
            '& .MuiChip-label': { width: '100%' },
          }}
        />
        {categories.map((category) => (
          <Chip
            key={category.name}
            icon={category.icon}
            label={category.name}
            onClick={() => onCategoryChange(category.name)}
            color={selectedCategory === category.name ? 'primary' : 'default'}
            sx={{
              cursor: 'pointer',
              justifyContent: 'flex-start',
              '& .MuiChip-label': { width: '100%' },
            }}
          />
        ))}
      </Stack>

      {/* Newsletter Signup */}
      <Box
        sx={{
          mt: 4,
          p: 3,
          bgcolor: 'white',
          borderRadius: 2,
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          Newsletter
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
          Get the latest articles delivered to your inbox
        </Typography>
        <TextField fullWidth size="small" placeholder="Your email" sx={{ mb: 2 }} />
        <Button variant="contained" fullWidth>
          Subscribe
        </Button>
      </Box>
    </Box>
  );
}
