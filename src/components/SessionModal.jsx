'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  AlertTitle,
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {
  ArrowBack,
  Close,
  Google,
  // LinkedIn,
  LockOutlined,
  MailOutline,
  VisibilityOffOutlined,
  VisibilityOutlined,
} from '@mui/icons-material';
import {
  signInGoogle,
  // signInLinkedIn,
  useSignIn,
  useSignUp,
} from '@/services/session';
import {
  trackRegistrationFailure,
  trackSignIn,
} from '@/utils/analytics';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Logo from './Logo';

export default function SessionModal({
  header,
  forRole,
  open,
  onClose,
  initialMode = 'sign-in',
  closable = false,
}) {
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState({ email: '', password: '', cpassword: '' });
  const [errors, setErrors] = useState({});
  const [visible, setVisible] = useState(false);
  const [cvisible, setCVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [agreed, setAgreed] = useState(false);
  const router = useRouter();

  const signin = useSignIn();
  const signup = useSignUp();

  const validation = useCallback(() => {
    const errs = {};

    if (!form.email) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = 'Email is invalid';
    }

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
        mode === 'sign-up' &&
        (!criterias.uppercase ||
          !criterias.lowercase ||
          !criterias.number ||
          !criterias.length)
      ) {
        errs.password =
          'Password must contain at least one uppercase letter, one lowercase letter, one number, and be at least 8 characters long';
      }
    }

    if (mode === 'sign-up') {
      if (!form.cpassword) {
        errs.cpassword = 'Please confirm your password';
      } else if (form.password !== form.cpassword) {
        errs.cpassword = 'Passwords do not match';
      }
    }

    setErrors(errs);

    return Object.keys(errs).length === 0;
  }, [form, mode]);

  const handleSignIn = useCallback(async () => {
    if (!validation()) return;

    try {
      setSubmitting(true);
      const result = await signin.mutateAsync({
        email: form.email,
        password: form.password,
        role: forRole,
      });
      
      // Track successful sign in
      trackSignIn(forRole, 'email', result?.data?.id);
      
      onClose();
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.data?.message || err.message || err;
      // setError(errorMessage);
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [form, forRole, validation, signin, onClose]);

  const handleSignUp = useCallback(async () => {
    if (!validation()) return;

    try {
      setSubmitting(true);
      await signup.mutateAsync({
        email: form.email,
        password: form.password,
        role: forRole,
      });
      
      // Registration tracking is handled in session provider
      
      router.push('/talent/profile/get-started');
      onClose();
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.data?.message || err.message || err;
      
      // Track failed registration
      const errorType = err.response?.status === 409 ? 'duplicate_email' : 
                       err.response?.status === 400 ? 'validation_error' : 'server_error';
      trackRegistrationFailure(forRole, 'email', errorType, errorMessage);
      
      // setError(errorMessage);
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [form, forRole, router, validation, signup, onClose]);

  const handleSignInGoogle = useCallback(async () => {
    try {
      setSubmitting(true);
      await signInGoogle(forRole);
      
      // Track Google sign in (note: actual success tracking should happen after redirect)
      trackSignIn(forRole, 'google');
      
      onClose();
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.data?.message || err.message || err;
      setError(errorMessage);
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  }, [forRole, onClose]);

  useEffect(() => {
    if (open) {
      setMode(initialMode);
    }
  }, [open, initialMode]);

  useEffect(() => {
    if (signin.error || signup.error) {
      const serviceError = signin.error || signup.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      setError(errorMessage);
      if (submitting) setSubmitting(false);
    }
  }, [signin.error, signup.error, submitting]);

  const dialogForm = useMemo(() => {
    if (mode === 'sign-in') {
      return (
        <DialogContent>
          <Box sx={{ mb: 4 }}>
            <Logo />
          </Box>
          {header ? (
            <Alert severity={header.severity || 'info'} sx={{ mb: 3 }}>
              <AlertTitle>{header.title}</AlertTitle>
              <Typography>{header.content}</Typography>
            </Alert>
          ) : (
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
                Sign in to your account
              </Typography>
            </Box>
          )}

          {forRole !== 'recruiter' ? (
            <>
              <TextField
                fullWidth
                label='Email Address'
                placeholder='Enter your email address'
                value={form.email}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, email: e.target.value }));
                  setErrors((errs) => ({ ...errs, email: undefined }));
                }}
                error={Boolean(errors.email)}
                helperText={errors.email}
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
                        color: errors.email ? 'error.main' : 'text.secondary',
                      }}
                    />
                  ),
                }}
              />

              <TextField
                fullWidth
                type={visible ? 'text' : 'password'}
                label='Password'
                placeholder='Enter your password'
                value={form.password}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, password: e.target.value }));
                  setErrors((errs) => ({ ...errs, password: undefined }));
                }}
                error={Boolean(errors.password)}
                helperText={errors.password}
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
                    <LockOutlined
                      sx={{
                        mr: 1.5,
                        color: errors.password
                          ? 'error.main'
                          : 'text.secondary',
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

              <Consent agreed={agreed} setAgreed={setAgreed} />

              <Button
                fullWidth
                size='large'
                variant='contained'
                onClick={handleSignIn}
                disabled={!agreed || submitting}
                sx={{
                  mt: 3,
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
                {submitting ? 'Signing In...' : 'Sign In'}
              </Button>

              <Divider sx={{ mt: 3 }}>Or</Divider>
            </>
          ) : (
            <Consent agreed={agreed} setAgreed={setAgreed} />
          )}

          <Button
            fullWidth
            disabled={!agreed || submitting}
            onClick={handleSignInGoogle}
            startIcon={<Google />}
            size='large'
            sx={{
              textTransform: 'none',
              mt: 3,
              py: 1.25,
              fontWeight: 600,
              borderRadius: 1.5,
              backgroundColor: !agreed || submitting ? 'grey' : '#4787f5',
              color: 'white',
              boxShadow: (theme) =>
                `0 4px 12px ${theme.palette.primary.main}40`,
              transition: 'all 0.2s',
              '&:hover': {
                backgroundColor: '#639cff',
                color: 'white',
                boxShadow: (theme) =>
                  `0 6px 16px ${theme.palette.primary.main}60`,
                transform: 'translateY(-2px)',
              },
              '&:active': {
                transform: 'translateY(0)',
              },
            }}
          >
            Sign In with Google
          </Button>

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

          {forRole !== 'recruiter' && (
            <>
              <Stack
                sx={{
                  flexDirection: { md: 'row' },
                  justifyContent: 'center',
                  alignItems: 'center',
                  mt: 4,
                  mb: 2,
                }}
              >
                <Typography variant='body2' color='text.secondary'>
                  Don&apos;t have an account?
                </Typography>
                <Button
                  sx={{
                    textTransform: 'none',
                    fontWeight: 600,
                    ml: 1,
                  }}
                  color='primary'
                  variant='text'
                  onClick={() => {
                    setMode('sign-up');
                    setErrors({});
                  }}
                >
                  Sign Up
                </Button>
              </Stack>

              <Button
                fullWidth
                sx={{
                  textTransform: 'none',
                  color: 'primary.main',
                }}
                variant='text'
                LinkComponent={Link}
                href='/password/change/request'
                onClick={() => {
                  onClose();
                }}
              >
                Forgot your password?
              </Button>
            </>
          )}
        </DialogContent>
      );
    } else if (mode === 'sign-up') {
      return (
        <DialogContent>
          <Stack
            direction='row'
            alignItems='center'
            spacing={1}
            sx={{ cursor: 'pointer', position: 'absolute', top: 8, left: 8 }}
            onClick={() => {
              setMode('sign-in');
              setErrors({});
            }}
          >
            <IconButton>
              <ArrowBack />
            </IconButton>
            <Typography variant='body2' color='text.secondary'>
              Back to Sign In
            </Typography>
          </Stack>
          <Box
            sx={{
              mb: 2,
              my: { xs: 4, sm: 0 },
            }}
          >
            <Logo />
          </Box>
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
              Create Account
            </Typography>
            <Typography
              variant='body1'
              color='text.secondary'
              sx={{
                fontSize: { xs: '14px', sm: '16px' },
              }}
            >
              Fill in your details to get started
            </Typography>
          </Box>

          <TextField
            fullWidth
            placeholder='Enter your email address'
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }));
              setErrors((errs) => ({ ...errs, email: undefined }));
            }}
            error={Boolean(errors.email)}
            helperText={errors.email}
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
                    color: errors.email ? 'error.main' : 'text.secondary',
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
                  {visible ? <VisibilityOutlined /> : <VisibilityOffOutlined />}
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

          <Consent agreed={agreed} setAgreed={setAgreed} />

          <Button
            fullWidth
            size='large'
            variant='contained'
            onClick={handleSignUp}
            disabled={!agreed || submitting}
            sx={{
              textTransform: 'none',
              mt: 3,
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
            {submitting ? 'Creating Account...' : 'Create Account'}
          </Button>
        </DialogContent>
      );
    }
  }, [
    mode,
    header,
    forRole,
    form.email,
    form.password,
    form.cpassword,
    errors.email,
    errors.password,
    errors.cpassword,
    visible,
    agreed,
    handleSignIn,
    submitting,
    handleSignInGoogle,
    error,
    onClose,
    cvisible,
    handleSignUp,
  ]);

  return (
    <>
      {!!open && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 1300,
            filter: 'blur(2px)',
            backdropFilter: 'blur(2px)',
            pointerEvents: 'none',
          }}
        />
      )}

      <Dialog
        scroll='body'
        open={open}
        onClose={closable ? onClose : undefined}
        maxWidth='sm'
        fullWidth
      >
        {closable && (
          <IconButton
            onClick={onClose}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
            }}
          >
            <Close />
          </IconButton>
        )}
        {dialogForm}
      </Dialog>
    </>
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
