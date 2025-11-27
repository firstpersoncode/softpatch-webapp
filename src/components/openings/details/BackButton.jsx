'use client';

import { ArrowBack } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

export default function BackButton() {
  const router = useRouter();
  const handleBack = useCallback(() => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.replace('/openings');
    }
  }, [router]);
  return (
    <IconButton size='small' onClick={handleBack}>
      <ArrowBack />
    </IconButton>
  );
}
