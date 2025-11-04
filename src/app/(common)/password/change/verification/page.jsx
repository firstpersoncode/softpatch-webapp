'use client';

import {
  Button,
  Container,
  Paper,
  Typography,
  Box,
  Fade,
  useTheme,
} from '@mui/material';
import { useEffect, useState } from 'react';
import VerificationInput from 'react-verification-input';
import { useRouter } from 'next/navigation';
import {
  useRequestChangePassword,
  useRequestChangePasswordVerification,
} from '@/services/user';
import { useChangePassword } from '@/providers/ChangePasswordProvider';

const VerifyChangePassword = () => {
  const theme = useTheme();
  const [code, setCode] = useState('');
  const [isCodeValid, setIsCodeValid] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();

  const {
    form,
    setMode,
    validate: _validate,
    countdownResend,
    setCountdownResend,
  } = useChangePassword();

  const requestChangePassword = useRequestChangePassword();
  const requestChangePasswordVerification =
    useRequestChangePasswordVerification();

  const isDisabled = !form.email || isCodeValid;

  const onSubmit = async () => {
    try {
      setSubmitting(true);
      await requestChangePasswordVerification.mutateAsync(code);
      router.push('/password/change/reset');
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.data?.message || err.message || err;
    //   setError(errorMessage);
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  const validate = () => {
    const errs = _validate();
    setError(errs.email);

    return Object.keys(errs).length === 0;
  };

  const onResendCode = async () => {
    if (!validate()) {
      return;
    }
    try {
      setSubmitting(true);
      await requestChangePassword.mutateAsync(form.email.trim());
      setCountdownResend(60);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.data?.message || err.message || err;
    //   setError(errorMessage);
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    setMode('verification');
  }, [setMode]);

  useEffect(() => {
    setIsCodeValid(code.length === 6);
  }, [code]);

  useEffect(() => {
    if (requestChangePassword.error || requestChangePasswordVerification.error) {
        const serviceError = requestChangePassword.error || requestChangePasswordVerification.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      setError(errorMessage);
      if (submitting) setSubmitting(false);
    }
  }, [requestChangePassword.error, requestChangePasswordVerification.error, submitting]);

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
                }
                `,
              transition: 'all 0.3s ease-in-out',
              position: 'relative',
            }}
          >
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
                Verification Code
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
                We have sent a verification code to your email address
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                mb: 4,
                '& .verification-container': {
                  width: '100%',
                  maxWidth: '360px',
                  justifyContent: 'center',
                },
                '& .verification-character': {
                  fontSize: '24px',
                  borderRadius: '8px',
                  backgroundColor: theme.palette.background.paper,
                  border: '1px solid',
                  borderColor: 'divider',
                  color: 'text.primary',
                  boxShadow: 'none',
                  transition: 'all 0.2s ease-in-out',
                },
                '& .verification-character--selected': {
                  borderColor: theme.palette.primary.main,
                  boxShadow: `0 0 0 1px ${theme.palette.primary.main}`,
                },
                '& .verification-character--filled': {
                  borderColor: theme.palette.primary.light,
                  backgroundColor: theme.palette.background.paper,
                },
              }}
            >
              <VerificationInput
                classNames={{
                  container: 'verification-container',
                  character: 'verification-character',
                  characterInactive: 'verification-character--inactive',
                  characterSelected: 'verification-character--selected',
                  characterFilled: 'verification-character--filled',
                }}
                autoFocus
                value={code}
                onChange={setCode}
                length={6}
              />
            </Box>

            {error && (
              <Fade in={!!error}>
                <Typography
                  sx={{
                    mb: 3,
                    color: 'error.main',
                    borderRadius: 1,
                    // bgcolor: 'error.light',
                    opacity: 0.8,
                    fontSize: '14px',
                    textAlign: 'center',
                  }}
                >
                  {error}
                </Typography>
              </Fade>
            )}

            <Button
              fullWidth
              size='large'
              variant='contained'
              onClick={onSubmit}
              sx={{
                textTransform: 'none',
                py: 1.5,
                fontWeight: 600,
                borderRadius: 1.5,
                boxShadow: (theme) =>
                  `0 4px 12px ${theme.palette.primary.main}40`,
                transition: 'all 0.2s',
                opacity: !isCodeValid || submitting ? 0.7 : 1,
                '&:hover': {
                  boxShadow: (theme) =>
                    `0 6px 16px ${theme.palette.primary.main}60`,
                  transform:
                    !isCodeValid || submitting ? 'none' : 'translateY(-2px)',
                },
                '&:active': {
                  transform: 'translateY(0)',
                },
              }}
              disabled={submitting || !isCodeValid}
            >
              {submitting ? 'Verifying...' : 'Verify Code'}
            </Button>

            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                justifyContent: 'center',
                alignItems: 'center',
                mt: 4,
                mb: 2,
              }}
            >
              <Typography
                variant='body2'
                color='text.secondary'
                sx={{
                  fontSize: '14px',
                  mr: 1,
                }}
              >
                Didn&apos;t receive code?
              </Typography>
              <Button
                onClick={onResendCode}
                sx={{
                  textTransform: 'none',
                }}
                variant='text'
                disabled={!isCodeValid || countdownResend > 0 || submitting}
              >
                Resend {countdownResend > 0 ? `(${countdownResend}s)` : ''}
              </Button>
            </Box>
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
};
export default VerifyChangePassword;
