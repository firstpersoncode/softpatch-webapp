import React from 'react';
import {
  Box,
  Typography,
  Button,
  Stack,
  Paper,
  IconButton,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';

export default function StepWrapper({
  title,
  description,
  icon,
  children,
  onBack,
  onSubmit,
  submitLabel = 'Continue',
  isSubmitting = false,
  showBackButton = true,
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        position: 'relative',
        p: { xs: 3, sm: 4 },
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 3,
        background: 'linear-gradient(135deg, #fafafa 0%, #ffffff 100%)',
      }}
    >
      {/* Back Button - Absolutely positioned */}
      {onBack && showBackButton && (
        <IconButton
          onClick={onBack}
          size="small"
          sx={{
            position: 'absolute',
            top: { xs: 16, sm: 24 },
            left: { xs: 16, sm: 24 },
            bgcolor: 'grey.100',
            '&:hover': { bgcolor: 'grey.200' },
            p: { xs: 0.5, sm: 1 },
            zIndex: 10,
          }}
        >
          <ArrowBack fontSize="small" />
        </IconButton>
      )}

      {/* Header */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>

        {/* Icon */}
        {icon && (
          <Box
            sx={{
              display: 'inline-flex',
              p: { xs: 1.5, sm: 2 },
              borderRadius: '50%',
              bgcolor: 'primary.main',
              color: 'white',
              mb: { xs: 1.5, sm: 2 },
              '& svg': {
                fontSize: { xs: '1.5rem', sm: '2rem' },
              },
            }}
          >
            {icon}
          </Box>
        )}

        {/* Title */}
        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontWeight: 700,
            color: 'text.primary',
            mb: { xs: 0.5, sm: 1 },
            fontSize: { xs: '1.25rem', sm: '2rem' },
          }}
        >
          {title}
        </Typography>

        {/* Description */}
        <Typography
          variant="body1"
          sx={{
            color: 'text.secondary',
            maxWidth: '400px',
            mx: 'auto',
            lineHeight: 1.6,
            fontSize: { xs: '0.875rem', sm: '1rem' },
          }}
        >
          {description}
        </Typography>
      </Box>

      {/* Form Content */}
      <Box sx={{ mb: 4 }}>
        {children}
      </Box>

      {/* Submit Button */}
      {onSubmit && (
        <Stack direction="row" justifyContent="center">
          <Button
            variant="contained"
            size="large"
            onClick={onSubmit}
            disabled={isSubmitting}
            sx={{
              minWidth: 200,
              py: 1.5,
              borderRadius: 2,
              fontWeight: 600,
              textTransform: 'none',
              fontSize: '1rem',
              boxShadow: 'none',
              '&:hover': {
                boxShadow: '0 4px 12px rgba(110, 143, 89, 0.3)',
                transform: 'translateY(-1px)',
              },
              transition: 'all 0.2s ease-in-out',
            }}
          >
            {isSubmitting ? 'Saving...' : submitLabel}
          </Button>
        </Stack>
      )}
    </Paper>
  );
} 