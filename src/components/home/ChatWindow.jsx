'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  Fab,
  Paper,
  Typography,
  IconButton,
  Avatar,
  Stack,
  Zoom,
  Divider,
  Tooltip,
  useMediaQuery,
  useTheme,
  Grow,
} from '@mui/material';
import {
  ChatBubbleOutline,
  Close,
  Email,
  HelpCenter,
  Schedule,
  AttachMoney,
  Security,
  Business,
} from '@mui/icons-material';
import Link from 'next/link';
import { APP_NAME } from '@/utils/constants';

const contactOptions = [
  {
    icon: <ChatBubbleOutline />,
    title: 'Live Chat',
    subtitle: 'We typically reply instantly',
    color: '#4ecdc4',
    bgcolor: 'rgba(0, 63, 59, 0.52)',
    href: `https://wa.me/${process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP?.replace(
      '+',
      ''
    )}?text=I'm%20looking%20for%20help%20with%20${APP_NAME}`,
    target: '_blank',
  },
  {
    icon: <Email />,
    title: 'Email',
    subtitle: 'Something important to share?',
    color: '#ff6b6b',
    bgcolor: 'rgba(73, 0, 0, 0.49)',
    href: `mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL}`,
  },
  {
    icon: <HelpCenter />,
    title: 'Help Center',
    subtitle: 'Browse our FAQs',
    color: '#ffd93d',
    bgcolor: 'rgba(82, 65, 0, 0.59)',
    href: '/help',
  },
];

export default function ChatWindow({
  autoOpen = true,
  faqItems = [
    {
      icon: <Schedule />,
      title: 'How does the matching process work?',
      color: '#4ecdc4',
    },
    {
      icon: <AttachMoney />,
      title: 'What are the pricing plans?',
      color: '#ff6b6b',
    },
    { icon: <Security />, title: 'Is my data secure?', color: '#ffd93d' },
    { icon: <Business />, title: 'How do I get started?', color: '#6c5ce7' },
  ],
}) {
  const [isOpen, setIsOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    let timer;
    let hasScrolled = false;

    const handleScroll = () => {
      if (!hasScrolled) {
        hasScrolled = true;

        if (!isMobile && autoOpen) {
          timer = setTimeout(() => {
            setIsOpen(true);
          }, 5000);
        }

        window.removeEventListener('scroll', handleScroll);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timer) clearTimeout(timer);
    };
  }, [isMobile, autoOpen]);

  const handleToggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Chat Window */}
      <Grow
        style={{ transformOrigin: 'bottom' }}
        unmountOnExit
        in={isOpen}
        timeout={400}
      >
        <Paper
          elevation={8}
          sx={{
            position: 'fixed',
            bottom: 100,
            right: 24,
            width: { xs: 'calc(100vw - 48px)', sm: 400 },
            maxHeight: { xs: 'calc(100vh - 180px)', sm: 'calc(100vh - 80px)' },
            borderRadius: 3,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            zIndex: 1300,
            bgcolor: 'rgba(0, 0, 0, 0.25)',
            backdropFilter: 'blur(10px)',
          }}
        >
          {/* Hero Banner */}
          <Box
            sx={{
              background: 'linear-gradient(135deg, #4ecdc4 0%, #44a3a0 100%)',
              height: 80,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: '-50%',
                right: '-20%',
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: '-30%',
                left: '-10%',
                width: '150px',
                height: '150px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
              },
            }}
          >
            <IconButton
              size='small'
              onClick={handleToggleChat}
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                color: 'white',
                bgcolor: 'rgba(255,255,255,0.2)',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.3)',
                },
              }}
            >
              <Close />
            </IconButton>
            <Typography
              variant='h5'
              fontWeight={700}
              color='white'
              sx={{ zIndex: 1 }}
            >
              How can we help?
            </Typography>
          </Box>

          {/* Content Area */}
          <Box
            sx={{
              flex: 1,
              overflowY: 'auto',
              py: 2,
            }}
          >
            {/* Profile Section */}
            <Box
              sx={{
                bgcolor: 'rgba(0, 0, 0, 0.25)',
                p: 3,
                textAlign: 'center',
                mt: -2,
                borderBottomLeftRadius: 6,
                borderBottomRightRadius: 6,
                // boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                position: 'relative',
                zIndex: 1,
              }}
            >
              <Avatar
                src='/images/chat.gif'
                alt='Support Team'
                sx={{
                  width: 120,
                  height: 120,
                  margin: '0 auto',
                  border: '4px solid white',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  mb: 2,
                  background:
                    'linear-gradient(135deg, #4ecdc4 0%, #44a3a0 100%)',
                  fontSize: '2rem',
                }}
              >
                👋
              </Avatar>
              <Typography
                variant='h6'
                fontWeight={600}
                gutterBottom
                color='white'
              >
                Sarah from Support
              </Typography>
              <Typography
                variant='body2'
                color='text.secondary'
                sx={{ mb: 1, color: 'white' }}
              >
                We&apos;re here to help!
              </Typography>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.5,
                  bgcolor: '#e8f5e9',
                  color: '#2e7d32',
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 2,
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    width: 10,
                    height: 10,
                    mr: 0.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      width: 8,
                      height: 8,

                      borderRadius: '50%',
                      bgcolor: '#4caf50',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                      bgcolor: '#68e96cff',
                      animation: 'pulse 1.5s infinite',
                      '@keyframes pulse': {
                        '0%': {
                          transform: 'scale(0)',
                          opacity: 1,
                        },
                        '100%': {
                          transform: 'scale(2)',
                          opacity: 0,
                        },
                      },
                    }}
                  />
                </Box>
                Online Now
              </Box>
            </Box>

            {/* FAQ Section */}
            <Box sx={{ p: 2 }}>
              <Stack spacing={1}>
                {faqItems.map((item, index) => (
                  <Paper
                    key={index}
                    elevation={0}
                    sx={{
                      bgcolor: 'white',
                      borderRadius: 2,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      border: '1px solid',
                      borderColor: 'transparent',
                      '&:hover': {
                        borderColor: item.color,
                        transform: 'translateX(4px)',
                        boxShadow: `0 4px 12px ${item.color}30`,
                      },
                    }}
                  >
                    <Stack direction='row' spacing={2} alignItems='center'>
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderTopLeftRadius: 2,
                          borderBottomLeftRadius: 2,
                          bgcolor: `${item.color}15`,
                          color: item.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {item.icon}
                      </Box>
                      <Typography
                        variant='body2'
                        fontWeight={500}
                        sx={{ flex: 1 }}
                      >
                        {item.title}
                      </Typography>
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Contact Options */}
            <Box sx={{ p: 2 }}>
              <Stack
                direction='row'
                justifyContent='space-evenly'
                spacing={3}
                alignItems='center'
              >
                {contactOptions.map((option, index) => (
                  <Tooltip
                    key={index}
                    title={option.subtitle}
                    arrow
                    placement='top'
                  >
                    <Link href={option.href || '#'} target={option.target}>
                      <Box
                        role='button'
                        sx={{
                          textAlign: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-8px)',
                            '& .icon-box': {
                              boxShadow: `0 12px 24px ${option.color}40`,
                              transform: 'scale(1.1)',
                            },
                          },
                        }}
                      >
                        <Box
                          className='icon-box'
                          sx={{
                            width: 72,
                            height: 72,
                            borderRadius: '50%',
                            bgcolor: option.bgcolor,
                            color: option.color,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto',
                            mb: 1,
                            border: '2px solid',
                            borderColor: option.color,
                            boxShadow: `0 4px 12px ${option.color}20`,
                            transition: 'all 0.3s ease',
                          }}
                        >
                          {option.icon}
                        </Box>
                        <Typography
                          variant='caption'
                          fontWeight={600}
                          display='block'
                          color='white'
                        >
                          {option.title}
                        </Typography>
                      </Box>
                    </Link>
                  </Tooltip>
                ))}
              </Stack>
            </Box>
          </Box>
        </Paper>
      </Grow>

      {/* Floating Chat Button */}
      <Fab
        color='primary'
        aria-label='chat'
        onClick={handleToggleChat}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 1300,
          width: 64,
          height: 64,
          background: 'linear-gradient(135deg, #4ecdc4 0%, #44a3a0 100%)',
          boxShadow: '0 8px 24px rgba(78, 205, 196, 0.4)',
          animation: 'bpulse 2s ease-in-out infinite',
          transition: 'all 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          '&:hover': {
            transform: 'scale(1.1)',
            boxShadow: '0 12px 32px rgba(78, 205, 196, 0.6)',
          },
          '@keyframes bpulse': {
            '0%, 100%': {
              transform: 'scale(1)',
              boxShadow: '0 8px 24px rgba(78, 205, 196, 0.4)',
            },
            '50%': {
              transform: 'scale(1.05)',
              boxShadow: '0 12px 32px rgba(78, 205, 196, 0.6)',
            },
          },
        }}
      >
        <Zoom in={isOpen} unmountOnExit timeout={300}>
          <Close sx={{ fontSize: 28, position: 'absolute' }} />
        </Zoom>
        <Zoom in={!isOpen} unmountOnExit timeout={300}>
          <ChatBubbleOutline sx={{ fontSize: 28, position: 'absolute' }} />
        </Zoom>
      </Fab>

      {/* Notification Badge */}
      {!isOpen && (
        <Zoom in timeout={300}>
          <Box
            sx={{
              position: 'fixed',
              bottom: 78,
              right: 78,
              zIndex: 1301,
              width: 24,
              height: 24,
              borderRadius: '50%',
              bgcolor: '#ff6b6b',
              border: '3px solid white',
              animation: 'bounce 1s ease-in-out infinite',
              '@keyframes bounce': {
                '0%, 100%': {
                  transform: 'translateY(0)',
                },
                '50%': {
                  transform: 'translateY(-8px)',
                },
              },
            }}
          />
        </Zoom>
      )}
    </>
  );
}
