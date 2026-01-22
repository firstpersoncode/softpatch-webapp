'use client';

import { useMemo } from 'react';
import {
  Button,
  TextField,
  Box,
  Typography,
  IconButton,
  Stack,
  Grid,
} from '@mui/material';
import {
  Info,
  AttachFile,
  InsertDriveFileOutlined,
  Close,
} from '@mui/icons-material';
import FormSection from '@/app/components/FormSection';
import LabeledInput from '@/app/components/LabeledInput';
import { DatePicker } from '@mui/x-date-pickers';
import CountrySelect from '@/app/components/CountrySelect';
import Link from 'next/link';

export default function BasicInformationForm({ form, errors, setForm, setErrors }) {
  const resumeLink = useMemo(() => {
    if (!form.resume) return '#';
    if (form.resume.location) return form.resume.location;
    return URL.createObjectURL(form.resume);
  }, [form.resume]);

  return (
    <FormSection
      title='Basic Information'
      icon={<Info color='primary' fontSize='small' />}
    >
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <LabeledInput label='Name' required>
            <TextField
              id='name'
              name='name'
              fullWidth
              size='small'
              placeholder='Enter full name'
              value={form.name}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, name: e.target.value }));
                setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              error={Boolean(errors.name)}
              helperText={errors.name}
            />
          </LabeledInput>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <LabeledInput label='Date of Birth'>
            <DatePicker
              id='dob'
              name='dob'
              value={form.dob}
              onChange={(v) => {
                setForm({ ...form, dob: v });
                setErrors((prev) => ({ ...prev, dob: undefined }));
              }}
              maxDate={new Date('2006-12-31')}
              referenceDate={new Date('1990-01-01')}
              placeholder='Select your date of birth'
              slotProps={{
                textField: {
                  id: 'dob',
                  name: 'dob',
                  fullWidth: true,
                  error: Boolean(errors.dob),
                  helperText: errors.dob,
                  size: 'small',
                },
              }}
            />
          </LabeledInput>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <LabeledInput
            label='Country of Residence'
            tooltip='Where talent currently live, despite their nationality'
          >
            <CountrySelect
              id='country'
              name='country'
              textFieldProps={{
                id: 'country',
                name: 'country',
              }}
              fullWidth
              size='small'
              placeholder='Select country of residence'
              value={form.country}
              onChange={(_, v) => {
                setForm((prev) => ({ ...prev, country: v.label }));
                setErrors((prev) => ({ ...prev, country: undefined }));
              }}
              error={Boolean(errors.country)}
              helperText={errors.country}
            />
          </LabeledInput>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <LabeledInput label='Nationality'>
            <CountrySelect
              id='nationality'
              name='nationality'
              textFieldProps={{
                id: 'nationality',
                name: 'nationality',
              }}
              fullWidth
              size='small'
              placeholder='Select nationality'
              value={form.nationality}
              onChange={(_, v) => {
                setForm((prev) => ({ ...prev, nationality: v.label }));
                setErrors((prev) => ({
                  ...prev,
                  nationality: undefined,
                }));
              }}
              error={Boolean(errors.nationality)}
              helperText={errors.nationality}
            />
          </LabeledInput>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <LabeledInput label='Job Title'>
            <TextField
              id='title'
              name='title'
              fullWidth
              size='small'
              placeholder='Enter current job title'
              value={form.title}
              onChange={(e) => {
                setForm((prev) => ({
                  ...prev,
                  title: e.target.value,
                }));
                setErrors((prev) => ({ ...prev, title: undefined }));
              }}
              error={Boolean(errors.title)}
              helperText={errors.title}
            />
          </LabeledInput>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <LabeledInput
            label='Resume'
            tooltip='Upload resume (PDF format only, max size 5MB)'
          >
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
                type='file'
                id='resume-input'
                name='resume'
                onChange={(e) => {
                  setForm((prev) => ({
                    ...prev,
                    resume: e.target.files?.[0] || null,
                  }));
                  setErrors((prev) => ({ ...prev, resume: undefined }));
                }}
              />
              <label htmlFor='resume-input' id='resume'>
                <Button
                  variant={form.resume ? 'outlined' : 'contained'}
                  component='span'
                  startIcon={<AttachFile />}
                  sx={{ textTransform: 'none' }}
                >
                  {form.resume ? 'Change Resume' : 'Upload Resume'}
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
          </LabeledInput>
        </Grid>
      </Grid>
    </FormSection>
  );
}
