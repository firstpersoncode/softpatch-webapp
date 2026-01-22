'use client';

import {
  Button,
  Container,
  IconButton,
  Paper,
  TextField,
  Typography,
  Box,
  Fade,
  Checkbox,
  FormControlLabel,
  Stack,
} from '@mui/material';
import { ArrowBackOutlined, MailOutline } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import { useRequestChangePassword } from '@/app/api/user';
import Logo from '@/app/components/Logo';
import Link from 'next/link';

export default function RequestChangePassword() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [errors, setErrors] = useState({});
  const [agreed, setAgreed] = useState(false);
  const router = useRouter();

  const {
    otpVerification: {
      form,
      setForm,
      setMode,
      validate: _validate,
      setCountdownResend,
      setRedirectUrl,
    },
    urlHistory: { lastUrl },
  } = useGlobalProvider();

  const requestChangePassword = useRequestChangePassword();

  const isDisabled = !(!submitting && form.email);

  const validate = () => {
    const errs = _validate();
    setErrors(errs);

    return Object.keys(errs).length === 0;
  };

  const onSubmit = async () => {
    if (!validate()) {
      return;
    }
    try {
      setSubmitting(true);
      await requestChangePassword.mutateAsync(form.email.trim());
      setCountdownResend(60);
      setRedirectUrl(lastUrl);
      router.push('/password/change/verification');
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.data?.message || err.message || err;
      // setError(errorMessage);
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    setMode('request');
  }, [setMode]);

  useEffect(() => {
    if (requestChangePassword.error) {
      const errorMessage =
        requestChangePassword.error.response?.data?.message ||
        requestChangePassword.error.data?.message ||
        requestChangePassword.error.message ||
        requestChangePassword.error;
      setError(errorMessage);
      if (submitting) setSubmitting(false);
    }
  }, [requestChangePassword.error, submitting]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: (theme) => theme.palette.grey[50],
      }}
    >
      <Container
        sx={{
          position: 'relative',
          px: 2,
          pb: 4,
        }}
        maxWidth='sm'
      >
        <Fade in={true} timeout={800}>
          <Paper
            elevation={2}
            sx={{
              borderRadius: 2,
              overflow: 'hidden',
              p: 4,
              px: 5,
              boxShadow: (theme) =>
                `0 10px 30px -5px ${
                  theme.palette.mode === 'dark'
                    ? 'rgba(0,0,0,0.4)'
                    : 'rgba(0,0,0,0.1)'
                }`,
              transition: 'all 0.3s ease-in-out',
              position: 'relative',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                top: 16,
                left: 16,
              }}
            >
              <IconButton
                onClick={() => router.back()}
                sx={{
                  bgcolor: 'background.paper',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  '&:hover': {
                    bgcolor: 'background.paper',
                  },
                }}
              >
                <ArrowBackOutlined />
              </IconButton>
            </Box>

            <Logo sx={{ mb: 5, mx: 'auto' }} />

            <Box
              sx={{
                mb: 4,
                mt: 3,
                textAlign: 'center',
              }}
            >
              <Typography
                variant='h4'
                sx={{
                  fontWeight: 700,
                  mb: 1.5,
                  fontSize: '24px',
                }}
              >
                Reset Password
              </Typography>
              <Typography
                variant='body1'
                color='text.secondary'
                sx={{
                  fontSize: '14px',
                  maxWidth: '400px',
                  mx: 'auto',
                }}
              >
                Enter your email address and we&apos;ll send you instructions to
                reset your password
              </Typography>
            </Box>

            <Box component='form' noValidate>
              <TextField
                fullWidth
                placeholder='Enter your email address'
                label='Email Address'
                type='email'
                autoComplete='email'
                value={form.email}
                onChange={(e) => {
                  setForm({ email: e.target.value });
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                error={Boolean(errors.email)}
                helperText={errors.email}
                sx={{
                  mb: 4,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 1.5,
                    transition: 'all 0.2s',
                    '&:hover': {
                      boxShadow: '0 0 0 1px rgba(0,0,0,0.05)',
                    },
                    '&.Mui-focused': {
                      boxShadow: (theme) =>
                        `0 0 0 2px ${theme.palette.primary.light}`,
                    },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <MailOutline
                      sx={{
                        mr: 1.5,
                        color: errors.username
                          ? 'error.main'
                          : 'text.secondary',
                      }}
                    />
                  ),
                }}
              />

              {error && (
                <Fade in={!!error}>
                  <Typography
                    sx={{
                      mb: 3,
                      color: 'error.main',
                      p: 1.5,
                      borderRadius: 1,
                      opacity: 0.8,
                      fontSize: '14px',
                    }}
                  >
                    {error}
                  </Typography>
                </Fade>
              )}

              <Consent
                agreed={agreed}
                setAgreed={setAgreed}
              />

              <Button
                fullWidth
                size='large'
                variant='contained'
                onClick={onSubmit}
                sx={{
                  mt: 3,
                  textTransform: 'none',
                  backgroundColor: isDisabled
                    ? 'action.disabledBackground'
                    : undefined,
                  pointerEvents: isDisabled ? 'none' : 'auto',
                  py: 1.5,
                  fontWeight: 600,
                  borderRadius: 1.5,
                  boxShadow: (theme) =>
                    `0 4px 12px ${theme.palette.primary.main}40`,
                  transition: 'all 0.2s',
                  '&:hover': {
                    boxShadow: (theme) =>
                      `0 6px 16px ${theme.palette.primary.main}60`,
                    transform: 'translateY(-2px)',
                  },
                  '&:active': {
                    transform: 'translateY(0)',
                  },
                }}
                disabled={!agreed || isDisabled || submitting}
              >
                {submitting ? 'Sending...' : 'Send Reset Instructions'}
              </Button>
            </Box>
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
}

function Consent({ agreed, setAgreed }) {
  return (
    <Stack direction='row' sx={{ justifyContent: 'center' }}>
      <FormControlLabel
        value='bottom'
        control={
          <Checkbox
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
        }
        label={
          <Typography variant='body2'>
            I have read and agree to the{' '}
            <Link
              href='/legal/privacy-policy'
              target='_blank'
              rel='noopener noreferrer'
            >
              <Typography
                variant='body2'
                component='span'
                sx={{
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  color: 'primary.main',
                }}
              >
                Privacy Policy
              </Typography>
            </Link>{' '}
            and{' '}
            <Link
              href='/legal/terms-of-service'
              target='_blank'
              rel='noopener noreferrer'
            >
              <Typography
                variant='body2'
                component='span'
                sx={{
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  color: 'primary.main',
                }}
              >
                Terms of Service
              </Typography>
            </Link>
          </Typography>
        }
        labelPlacement='right'
      />
    </Stack>
  );
}