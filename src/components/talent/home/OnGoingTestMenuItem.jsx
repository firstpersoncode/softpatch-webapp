"use client";

import { useState, useEffect, useMemo, useRef } from 'react';
import { ListItemButton, Typography, Box, useTheme } from '@mui/material';
import { usePathname, useRouter } from 'next/navigation';

const OnGoingTestMenuItem = ({ assessment, onClick, onAutoCompleted, isLast = false }) => {
  const theme = useTheme();
  const intervalRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [timeOver, setTimeOver] = useState(false);

  const skillTest = useMemo(() => {
    return assessment?.skillTest || null;
  }, [assessment]);

  const pathname = usePathname();
  const router = useRouter();

  // Check if this test item is active
  const isActive = pathname.includes(`/skill-test/${skillTest?.id}`);

  useEffect(() => {
    const durationDays = Number(skillTest?.duration_days ?? 0);
    const durationHours = Number(skillTest?.duration_hours ?? 0);
    const durationMinutes = Number(skillTest?.duration_minutes ?? 0);

    const durationInSeconds =
      durationDays * 24 * 60 * 60 +
      durationHours * 60 * 60 +
      durationMinutes * 60;

    const now = Date.now();
    const startedTimestamp = new Date(assessment.created_at).getTime();

    const durationRemaining =
      durationInSeconds - Math.floor((now - startedTimestamp) / 1000);
    setTimeLeft(Math.max(0, durationRemaining));
  }, [skillTest, assessment.created_at]);

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(intervalRef.current);
          setTimeOver(true);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [skillTest]);

  useEffect(() => {
    if (timeOver) {
      onAutoCompleted?.(skillTest);
      setTimeOver(false); // Reset timeOver state after handling
    }
  }, [timeOver, onAutoCompleted, skillTest]);

  // Format time remaining for display
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds
        .toString()
        .padStart(2, '0')}`;
    }
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const timePercentage = useMemo(() => {
    const durationDays = Number(skillTest?.duration_days ?? 0);
    const durationHours = Number(skillTest?.duration_hours ?? 0);
    const durationMinutes = Number(skillTest?.duration_minutes ?? 0);

    const durationInSeconds =
      durationDays * 24 * 60 * 60 +
      durationHours * 60 * 60 +
      durationMinutes * 60;

    const totalTime = durationInSeconds;
    return (timeLeft / totalTime) * 100;
  }, [
    skillTest?.duration_days,
    skillTest?.duration_hours,
    skillTest?.duration_minutes,
    timeLeft,
  ]);

  const getTimeColor = () => {
    if (timePercentage > 50) return theme.palette.success.main;
    if (timePercentage > 20) return theme.palette.warning.main;
    return theme.palette.error.main;
  };

  const handleClick = async () => {
    if (!timeLeft) return;
    
    try {
      const docEl = document.documentElement;
      const requestMethod =
        docEl.requestFullscreen ||
        docEl.webkitRequestFullscreen ||
        docEl.mozRequestFullScreen ||
        docEl.msRequestFullscreen;

      if (requestMethod) {
        await requestMethod.call(docEl);
        router.push(`/skill-test/${skillTest?.id}/test`);
      } else {
        throw new Error('Fullscreen API not supported');
      }
    } catch (error) {
      console.error('Failed to enter fullscreen:', error);
      router.push(`/skill-test/${skillTest?.id}/test`);
    }
    
    if (onClick) onClick();
  };

  return (
    <ListItemButton
      onClick={handleClick}
      disabled={!timeLeft}
      sx={{
        py: 1,
        px: 2,
        borderRadius: '6px',
        backgroundColor: isActive ? 'primary.lighter' : 'transparent',
        border: '1px solid',
        borderColor: isActive ? 'primary.light' : 'transparent',
        minHeight: 40,
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          backgroundColor: timeLeft 
            ? (isActive ? 'primary.lighter' : 'action.hover')
            : 'transparent',
          borderColor: timeLeft && !isActive ? 'grey.300' : undefined,
        },
        '&.Mui-disabled': {
          opacity: 0.6,
          cursor: 'not-allowed',
        },
      }}
    >
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        width: '100%',
        gap: 1,
        minWidth: 0, // Important for text truncation to work
      }}>
        <Typography
          variant='body2'
          sx={{
            fontWeight: isActive ? 600 : 500,
            fontSize: '0.8rem',
            color: timeLeft 
              ? (isActive ? 'primary.main' : 'text.primary')
              : 'text.disabled',
            flex: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            mr: 1,
          }}
        >
          {skillTest?.title || 'Test'}
        </Typography>
        
        <Typography
          variant='caption'
          sx={{
            fontFamily: 'monospace',
            fontSize: '0.7rem',
            fontWeight: 600,
            color: timeLeft > 0 ? getTimeColor() : 'error.main',
            backgroundColor: timeLeft > 0 ? `${getTimeColor()}15` : 'error.lighter',
            px: 1,
            py: 0.25,
            borderRadius: '4px',
            minWidth: 'fit-content',
            textAlign: 'center',
          }}
        >
          {timeLeft > 0 ? formatTime(timeLeft) : 'Expired'}
        </Typography>
      </Box>
    </ListItemButton>
  );
};

export default OnGoingTestMenuItem;
