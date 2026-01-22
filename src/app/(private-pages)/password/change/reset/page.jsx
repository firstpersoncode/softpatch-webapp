'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Container,
  Fade,
  IconButton,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import {
  LockOutlined,
  MailOutline,
  VisibilityOffOutlined,
  VisibilityOutlined,
} from '@mui/icons-material';
import { useGlobalProvider } from '@/app/providers/GlobalProvider';
import { useChangePassword as useChangePasswordService } from '@/app/api/user';
import { useRouter } from 'next/navigation';

export default function ResetPassword() {
  const [form, setForm] = useState({ password: '', cpassword: '' });
  const [errors, setErrors] = useState({});
  const [visible, setVisible] = useState(false);
  const [cvisible, setCVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const {
    session: { user },
    otpVerification: { form: _form, redirectUrl, setMode },
  } = useGlobalProvider();
  const changePassword = useChangePasswordService();

  const router = useRouter();

  const validation = useCallback(() => {
    const errs = {};

    if (!form.password) {
      errs.password = 'Password is required';
    } else {
      const criterias = {
        uppercase: /[A-Z]/.test(form.password),
        lowercase: /[a-z]/.test(form.password),
        number: /[0-9]/.test(form.password),
        length: form.password.length >= 8,
      };

      if (
        !criterias.uppercase ||
        !criterias.lowercase ||
        !criterias.number ||
        !criterias.length
      ) {
        errs.password =
          'Password must contain at least one uppercase letter, one lowercase letter, one number, and be at least 8 characters long';
      }
    }

    if (!form.cpassword) {
      errs.cpassword = 'Please confirm your password';
    } else if (form.password !== form.cpassword) {
      errs.cpassword = 'Passwords do not match';
    }

    setErrors(errs);

    return Object.keys(errs).length === 0;
  }, [form]);

  const onSubmit = useCallback(async () => {
    if (!validation()) {
      return;
    }

    try {
      setSubmitting(true);
      await changePassword.mutateAsync(form.password);
      setSuccessMessage(
        "Password has been successfully changed. You'll be redirected shortly."
      );
      setTimeout(() => {
        router.replace(redirectUrl || (user ? `/${user.entity_role}/home` : '/'));
      }, 3000);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.data?.message || err.message || err;
      //   setError(errorMessage);
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [validation, user, changePassword, form.password, router, redirectUrl]);

  useEffect(() => {
    setMode('reset');
  }, [setMode]);

  useEffect(() => {
    if (changePassword.error) {
      const errorMessage =
        changePassword.error.response?.data?.message ||
        changePassword.error.data?.message ||
        changePassword.error.message ||
        changePassword.error;
      setError(errorMessage);
      if (submitting) setSubmitting(false);
    }
  }, [changePassword.error, submitting]);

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
                }
                `,
              transition: 'all 0.3s ease-in-out',
              position: 'relative',
            }}
          >
            <Box
              sx={{
                mb: 4,
                textAlign: 'center',
              }}
            >
              <Typography
                variant='h4'
                sx={{
                  fontWeight: 700,
                  my: 1.5,
                  fontSize: { xs: '18px', sm: '24px' },
                }}
              >
                Set Password
              </Typography>
            </Box>

            <TextField
              fullWidth
              placeholder='Enter your email address'
              value={_form.email}
              disabled
              sx={{
                mb: 3,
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
                      color: 'text.secondary',
                    }}
                  />
                ),
              }}
            />

            <TextField
              fullWidth
              type={visible ? 'text' : 'password'}
              placeholder='Enter your password'
              value={form.password}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, password: e.target.value }));
                setErrors((errs) => ({ ...errs, password: undefined }));
              }}
              error={Boolean(errors.password)}
              helperText={errors.password}
              sx={{
                mb: 3,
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
                  <LockOutlined
                    sx={{
                      mr: 1.5,
                      color: errors.password ? 'error.main' : 'text.secondary',
                    }}
                  />
                ),
                endAdornment: (
                  <IconButton
                    onClick={() => setVisible((v) => !v)}
                    sx={{ color: 'text.secondary' }}
                  >
                    {visible ? (
                      <VisibilityOutlined />
                    ) : (
                      <VisibilityOffOutlined />
                    )}
                  </IconButton>
                ),
              }}
            />

            <TextField
              fullWidth
              type={cvisible ? 'text' : 'password'}
              placeholder='Re-enter your password'
              value={form.cpassword}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, cpassword: e.target.value }));
                setErrors((errs) => ({ ...errs, cpassword: undefined }));
              }}
              error={Boolean(errors.cpassword)}
              helperText={errors.cpassword}
              sx={{
                mb: 3,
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
                  <LockOutlined
                    sx={{
                      mr: 1.5,
                      color: errors.cpassword ? 'error.main' : 'text.secondary',
                    }}
                  />
                ),
                endAdornment: (
                  <IconButton
                    onClick={() => setCVisible((v) => !v)}
                    sx={{ color: 'text.secondary' }}
                  >
                    {cvisible ? (
                      <VisibilityOutlined />
                    ) : (
                      <VisibilityOffOutlined />
                    )}
                  </IconButton>
                ),
              }}
            />

            {error && (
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
            )}

            {successMessage && (
              <Alert severity='success' sx={{ mb: 3 }}>
                {successMessage}
              </Alert>
            )}

            <Button
              fullWidth
              size='large'
              variant='contained'
              onClick={onSubmit}
              disabled={submitting}
              sx={{
                textTransform: 'none',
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
            >
              {submitting ? 'Setting New Password...' : 'Set New Password'}
            </Button>
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
}
