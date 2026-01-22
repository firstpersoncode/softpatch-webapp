'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Alert,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  InputAdornment,
  IconButton,
} from '@mui/material';
import {
  AttachFile,
  Close,
  InsertDriveFileOutlined,
} from '@mui/icons-material';
import CountrySelect from '@/app/components/CountrySelect';
import { DatePicker } from '@mui/x-date-pickers';
import { differenceInYears } from 'date-fns';
import Link from 'next/link';

const ApplicationDialog = ({
  open,
  onClose,
  onSubmit,
  job,
  user,
  talent,
  isApplied,
  isSubmitting,
}) => {
  const [dobPickerOpen, setDobPickerOpen] = useState(false);
  const [applyStep, setApplyStep] = useState(0);
  const [form, setForm] = useState({
    name: '',
    email: '',
    dob: null,
    phonenumber: '',
    country: '',
    resume: null,
    coverLetter: '',
    notice_period_number: '1',
    notice_period_label: 'month',
    expected_salary_min: '',
    expected_salary_max: '',
  });
  const [errors, setErrors] = useState({});

  const resumeLink = useMemo(() => {
    if (!form.resume) return '#';
    if (form.resume.location) return form.resume.location;
    return URL.createObjectURL(form.resume);
  }, [form.resume]);

  const validate = () => {
    const e = {};
    if (applyStep === 0) {
      if (!form.name.trim()) e.name = 'Name is required';
      if (!form.email.trim()) e.email = 'Email is required';
      else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(form.email.trim())) {
          e.email = 'Email is not valid';
        }
      }
      if (!form.phonenumber.trim()) e.phonenumber = 'Phone Number is required';
      else {
        const phoneRegex = /^\+?[1-9]\d{1,14}$/; // E.164 format
        if (!phoneRegex.test(form.phonenumber.trim())) {
          e.phonenumber = 'Phone Number is not valid';
        }
      }
    }

    if (applyStep === 1) {
      if (!form.dob) e.dob = 'Date of birth is required';
      else {
        if (form.dob > new Date()) {
          e.dob = 'Date of birth cannot be in the future';
        } else if (differenceInYears(new Date(), form.dob) < 18) {
          e.dob = 'You must be at least 18 years old to apply';
        }
      }
      if (!form.country.trim()) e.country = 'Country is required';
    }

    if (applyStep === 2) {
      if (form.notice_period_number) {
        const npNum = Number(form.notice_period_number);
        if (isNaN(npNum) || npNum < 1) {
          e.notice_period_number = 'Notice period must be at least 1';
        }
      } else {
        e.notice_period_number = 'Notice period is required';
      }

      if (form.expected_salary_min) {
        const salMin = Number(form.expected_salary_min);
        if (isNaN(salMin) || salMin < 1) {
          e.expected_salary_min = 'Expected salary min must be at least 1';
        }
      } else {
        e.expected_salary_min = 'Expected salary min is required';
      }

      if (form.expected_salary_max) {
        const salMax = Number(form.expected_salary_max);
        if (isNaN(salMax) || salMax < 1) {
          e.expected_salary_max = 'Expected salary max must be at least 1';
        } else if (
          form.expected_salary_min &&
          salMax < Number(form.expected_salary_min)
        ) {
          e.expected_salary_max =
            'Expected salary max must be greater than or equal to min';
        }
      }
    }

    if (applyStep === 3) {
      if (!form.resume) e.resume = 'Resume file is required';
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSubmit(form);
    }
  };

  useEffect(() => {
    if (!open) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setApplyStep(0);

    if (!user?.id || !talent?.id || isApplied) return;

    setForm((prev) => ({
      ...prev,
      name: prev.name || talent.profile?.name || '',
      email: prev.email || user.email || '',
      dob:
        prev.dob || talent.profile?.dob ? new Date(talent.profile?.dob) : null,
      phonenumber: prev.phonenumber || user?.phonenumber || '',
      country: prev.country || talent.profile?.country || '',
      resume: prev.resume || talent.resumes?.[0] || null,
    }));
  }, [open, user, talent, isApplied]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth='xs' fullWidth>
      <DialogTitle>
        <Typography
          variant='h6'
          sx={{ fontWeight: 600, fontSize: '1rem', mb: 1 }}
        >
          Apply for {job?.title}
        </Typography>

        <Alert severity='info'>
          <Typography
            variant='body2'
            sx={{ fontWeight: 500, fontSize: '0.8rem', mb: 0.5 }}
          >
            Please fill out the form below to complete your application.
          </Typography>
          <Typography variant='body2' sx={{ fontSize: '0.7rem' }}>
            Review your details and upload your resume before submitting.
          </Typography>
        </Alert>
      </DialogTitle>
      <DialogContent dividers>
        {/* Step 0: Name, Email, Phone */}
        {applyStep === 0 && (
          <Stack spacing={3}>
            <TextField
              fullWidth
              size='small'
              label='Name'
              name='name'
              required
              value={form.name}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, name: e.target.value }));
                setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              error={!!errors.name}
              helperText={errors.name}
            />

            <TextField
              fullWidth
              size='small'
              name='email'
              label='Email'
              type='email'
              required
              disabled={!!user?.email}
              value={form.email}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, email: e.target.value }));
                setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              error={!!errors.email}
              helperText={errors.email}
            />

            <TextField
              fullWidth
              size='small'
              name='phonenumber'
              label='Phone Number'
              required
              type='tel'
              disabled={!!user?.phonenumber}
              value={form.phonenumber}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, phonenumber: e.target.value }));
                setErrors((prev) => ({ ...prev, phonenumber: undefined }));
              }}
              error={!!errors.phonenumber}
              helperText={
                errors.phonenumber ?? 'Include country code, e.g. +65xxxxx...'
              }
            />
          </Stack>
        )}

        {applyStep === 1 && (
          <Stack spacing={3}>
            <DatePicker
              value={form.dob}
              onChange={(v) => {
                setForm((prev) => ({ ...prev, dob: v }));
                setErrors((prev) => ({ ...prev, dob: undefined }));
              }}
              open={dobPickerOpen}
              onOpen={() => setDobPickerOpen(true)}
              onClose={() => setDobPickerOpen(false)}
              maxDate={new Date()}
              slotProps={{
                textField: {
                  fullWidth: true,
                  size: 'small',
                  label: 'Date of Birth',
                  required: true,
                  id: 'apply_dob',
                  inputProps: { readOnly: true },
                  onClick: () => setDobPickerOpen(true),
                  error: !!errors.dob,
                  helperText: errors.dob,
                },
              }}
            />

            <CountrySelect
              value={form.country}
              label='Country of Residence'
              onChange={(_, v) => {
                setForm((prev) => ({ ...prev, country: v?.label }));
                setErrors((prev) => ({ ...prev, country: undefined }));
              }}
              textFieldProps={{
                label: 'Country of Residence',
                id: 'apply_country',
                required: true,
              }}
              fullWidth
              size='small'
              error={!!errors.country}
              helperText={errors.country}
            />
          </Stack>
        )}

        {/* Step 2: Notice, Salary */}
        {applyStep === 2 && (
          <Stack spacing={3}>
            <Box>
              <Typography
                variant='subtitle2'
                sx={{
                  mb: 1.5,
                  fontSize: '0.8rem',
                  color:
                    errors.notice_period_number || errors.notice_period_label
                      ? 'error.main'
                      : 'grey.700',
                  fontWeight: 500,
                }}
              >
                Notice Period *
              </Typography>

              <Stack direction='row' spacing={2}>
                <TextField
                  fullWidth
                  size='small'
                  type='number'
                  label='Count'
                  placeholder='Number'
                  value={form.notice_period_number}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      notice_period_number: e.target.value,
                    }));
                    setErrors((prev) => ({
                      ...prev,
                      notice_period_number: undefined,
                    }));
                  }}
                  sx={{ maxWidth: 150 }}
                  inputProps={{ min: 1, sx: { maxWidth: 150 } }}
                  InputProps={{ sx: { maxWidth: 150 } }}
                  error={!!errors.notice_period_number}
                />

                <TextField
                  fullWidth
                  size='small'
                  select
                  label='Period'
                  value={form.notice_period_label}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      notice_period_label: e.target.value,
                    }));
                    setErrors((prev) => ({
                      ...prev,
                      notice_period_label: undefined,
                    }));
                  }}
                  SelectProps={{ native: true }}
                  error={!!errors.notice_period_label}
                >
                  <option value='day'>Day</option>
                  <option value='week'>Week</option>
                  <option value='month'>Month</option>
                </TextField>
              </Stack>

              {(errors.notice_period_number || errors.notice_period_label) && (
                <Typography
                  variant='caption'
                  color='error'
                  sx={{ mt: 1.5, ml: 1.5 }}
                >
                  {errors.notice_period_number || errors.notice_period_label}
                </Typography>
              )}
            </Box>

            <Box>
              <Typography
                variant='subtitle2'
                sx={{
                  mb: 1.5,
                  fontSize: '0.8rem',
                  color:
                    errors.expected_salary_min || errors.expected_salary_max
                      ? 'error.main'
                      : 'grey.700',
                  fontWeight: 500,
                }}
              >
                Expected Salary Range *
              </Typography>
              <Stack direction='column' spacing={2}>
                <TextField
                  fullWidth
                  size='small'
                  type='number'
                  label='Min'
                  value={form.expected_salary_min}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      expected_salary_min: e.target.value,
                    }));
                    setErrors((prev) => ({
                      ...prev,
                      expected_salary_min: undefined,
                    }));
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        {job?.salary_currency || 'USD'}
                      </InputAdornment>
                    ),
                  }}
                  error={!!errors.expected_salary_min}
                  // helperText={errors.expected_salary_min?.message}
                />

                <TextField
                  fullWidth
                  size='small'
                  type='number'
                  label='Max'
                  value={form.expected_salary_max}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      expected_salary_max: e.target.value,
                    }));
                    setErrors((prev) => ({
                      ...prev,
                      expected_salary_max: undefined,
                    }));
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        {job?.salary_currency || 'USD'}
                      </InputAdornment>
                    ),
                  }}
                  error={!!errors.expected_salary_max}
                  // helperText={errors.expected_salary_max?.message}
                />
              </Stack>

              {(errors.expected_salary_min || errors.expected_salary_max) && (
                <Typography
                  variant='caption'
                  color='error'
                  sx={{ mt: 1.5, ml: 1.5 }}
                >
                  {errors.expected_salary_min || errors.expected_salary_max}
                </Typography>
              )}
            </Box>
          </Stack>
        )}

        {/* Step 3: Resume, Cover Letter */}
        {applyStep === 3 && (
          <Stack spacing={3}>
            <Box
              sx={{
                border: form.resume ? '1px solid' : '2px dashed',
                borderColor: errors.resume ? 'error.main' : 'grey.300',
                borderRadius: 1,
                py: 4,
                px: 2,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                bgcolor: form.resume ? 'grey.100' : 'transparent',
              }}
            >
              <input
                accept='.pdf'
                style={{ display: 'none' }}
                id='apply_resume'
                type='file'
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  setForm((prev) => ({ ...prev, resume: file }));
                  setErrors((prev) => ({ ...prev, resume: undefined }));
                }}
              />
              <label htmlFor='apply_resume'>
                <Button
                  variant={form.resume ? 'outlined' : 'contained'}
                  component='span'
                  startIcon={<AttachFile />}
                  sx={{ textTransform: 'none' }}
                >
                  {form.resume ? 'Change Resume' : 'Upload Resume *'}
                </Button>
              </label>

              {form.resume ? (
                <Stack
                  direction='row'
                  alignItems='center'
                  spacing={1}
                  sx={{ mt: 2 }}
                >
                  <InsertDriveFileOutlined color='action' fontSize='small' />
                  <Link
                    href={resumeLink}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <Typography
                      variant='caption'
                      sx={{
                        textDecoration: 'underline',
                        cursor: 'pointer',
                      }}
                    >
                      {form.resume.name}
                      {form.resume.size
                        ? ` ${(form.resume.size / 1024 / 1024).toFixed(2)} MB`
                        : null}
                    </Typography>
                  </Link>
                  <IconButton
                    size='small'
                    onClick={() => {
                      setForm((prev) => ({ ...prev, resume: null }));
                      setErrors((prev) => ({
                        ...prev,
                        resume: undefined,
                      }));
                    }}
                  >
                    <Close fontSize='small' />
                  </IconButton>
                </Stack>
              ) : (
                <Typography
                  variant='caption'
                  color='text.secondary'
                  sx={{ mt: 2 }}
                >
                  PDF Format Only / Max Size 5MB
                </Typography>
              )}

              {errors.resume && (
                <Typography
                  variant='caption'
                  color='error'
                  sx={{ mt: 1, display: 'block' }}
                >
                  {errors.resume}
                </Typography>
              )}
            </Box>

            <TextField
              fullWidth
              size='small'
              label='Cover Letter'
              value={form.coverLetter}
              onChange={(e) => {
                setForm((prev) => ({
                  ...prev,
                  coverLetter: e.target.value,
                }));
                setErrors((prev) => ({ ...prev, coverLetter: undefined }));
              }}
              error={!!errors.coverLetter}
              helperText={
                <Stack direction='row' justifyContent='space-between'>
                  {errors.coverLetter ? (
                    <Typography variant='caption' color='error'>
                      {errors.coverLetter}
                    </Typography>
                  ) : (
                    <Typography variant='caption' color='text.secondary'>
                      Message to the recruiter (optional)
                    </Typography>
                  )}

                  <Typography variant='caption' color='text.secondary'>
                    {form.coverLetter ? form.coverLetter.length : 0}
                    /3000
                  </Typography>
                </Stack>
              }
              multiline
              minRows={3}
              maxRows={6}
              inputProps={{ maxLength: 3000 }}
            />
          </Stack>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button
          onClick={() => {
            if (applyStep === 0) {
              onClose();
            } else {
              setApplyStep((s) => s - 1);
            }
          }}
          variant='outlined'
          sx={{ textTransform: 'none' }}
          disabled={isSubmitting}
        >
          {applyStep === 0 ? 'Cancel' : 'Back'}
        </Button>

        {applyStep < 3 ? (
          <Button
            variant='contained'
            color='primary'
            sx={{ textTransform: 'none' }}
            onClick={() => {
              if (validate()) setApplyStep((s) => s + 1);
            }}
          >
            Next
          </Button>
        ) : (
          <Button
            type='submit'
            variant='contained'
            color='primary'
            sx={{ textTransform: 'none' }}
            onClick={handleSubmit}
            disabled={isApplied || isSubmitting}
          >
            Submit and Apply
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default ApplicationDialog;
