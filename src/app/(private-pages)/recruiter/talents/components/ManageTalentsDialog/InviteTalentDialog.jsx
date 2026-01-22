'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  Typography,
  IconButton,
  Alert,
} from '@mui/material';
import {
  Add,
  FolderCopy,
  HotelClass,
  Email,
  Close,
  Person,
} from '@mui/icons-material';
import Dialog from '@/app/components/Dialog';
import { useSnackbar } from 'notistack';
import FormSection from '@/app/components/FormSection';
import LabeledInput from '@/app/components/LabeledInput';
import BasicInformationForm from './BasicInformationForm';
import ExperienceForm from './ExperienceForm';
import ProjectForm from './ProjectForm';
import SkillForm from './SkillForm';
import {
  inviteTalentCheckEmail,
  useInviteTalent,
} from '@/app/api/recruiter/talent-group';
import { differenceInYears } from 'date-fns';

const defaultFormState = {
  email: '',
  phonenumber: '',
  name: '',
  dob: null,
  country: '',
  nationality: '',
  title: '',
  about: '',
  resume: null,
  experiences: [],
  projects: [],
  skills: [],
};

export default function InviteTalentDialog({ open, onClose }) {
  const { enqueueSnackbar } = useSnackbar();
  const [form, setForm] = useState(defaultFormState);
  const [submitting, setSubmitting] = useState(false);
  const [checkingEmail, setCheckingEmail] = useState(false);
  const [verifiedEmail, setVerifiedEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(0);

  const inviteTalent = useInviteTalent();
  //   const inviteTalentCheckEmail = useInviteTalentCheckEmail();

  const validate = async () => {
    const errs = {};

    if (!form.email || form.email.trim() === '') {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = 'Email is invalid';
    }

    if (!!form.phonenumber) {
      const phoneRegex = /^\+?[1-9]\d{1,14}$/; // E.164 format
      if (!phoneRegex.test(form.phonenumber.trim())) {
        errs.phonenumber = 'Phone Number is not valid';
      }
    }

    if (step === 0) {
      if (form.email.trim() !== verifiedEmail) {
        try {
          setCheckingEmail(true);
          await inviteTalentCheckEmail(form.email.trim());
          setVerifiedEmail(form.email.trim());
        } catch (err) {
          console.error(err);
          errs.email = String(
            err.response?.data?.message || err.data?.message || err.message
          );
        } finally {
          setCheckingEmail(false);
        }
      }

      setErrors(errs);
      return Object.keys(errs).length === 0;
    }

    if (!form.name || form.name.trim() === '') {
      errs.name = 'Name is required';
    }

    if (!!form.dob && differenceInYears(new Date(), new Date(form.dob)) < 18) {
      errs.dob = 'You must be at least 18 years old';
    }

    if (!!form.resume) {
      if (form.resume.size && form.resume.size > 5 * 1024 * 1024) {
        errs.resume = 'Resume must be less than 5MB';
      } else if (form.resume.type && form.resume.type !== 'application/pdf') {
        errs.resume = 'Resume must be a PDF file';
      }
    }

    if (step === 1) {
      setErrors(errs);
      return Object.keys(errs).length === 0;
    }

    if (form.experiences.length > 0) {
      for (const experience of form.experiences) {
        if (!experience.title || experience.title.trim() === '') {
          errs.experiences = 'All experiences must have a title';
          break;
        }
        if (!experience.company || experience.company.trim() === '') {
          errs.experiences = 'All experiences must have a company name';
          break;
        }
        if (!experience.start_year || experience.start_year.trim() === '') {
          errs.experiences = 'All experiences must have a start year';
          break;
        }
        if (
          experience.is_current === false &&
          experience.start_year &&
          !(
            experience.end_year &&
            experience.end_year.trim() !== '' &&
            Number(experience.end_year) >= Number(experience.start_year)
          )
        ) {
          errs.experiences =
            'All experiences must have a valid end year or be marked as current';
          break;
        }

        if (experience.frameworks.length === 0) {
          errs.frameworks = 'Select at least one framework';
        }
      }
    }

    if (step === 2) {
      setErrors(errs);
      return Object.keys(errs).length === 0;
    }

    if (form.projects.length > 0) {
      for (const project of form.projects) {
        if (!project.name || project.name.trim() === '') {
          errs.projects = 'All projects must have a name';
          break;
        }
        if (project.link && project.link.trim() !== '') {
          const urlPattern = new RegExp(
            '^(https?:\\/\\/)?' + // protocol
              '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
              '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
              '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
              '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
              '(\\#[-a-z\\d_]*)?$',
            'i'
          );
          if (!urlPattern.test(project.link.trim())) {
            errs.projects = 'All projects must have a valid link';
            break;
          }
        }
        if (!project.start_year || project.start_year.trim() === '') {
          errs.projects = 'All projects must have a start year';
          break;
        }
        if (
          project.is_current === false &&
          project.start_year &&
          !(
            project.end_year &&
            project.end_year.trim() !== '' &&
            Number(project.end_year) >= Number(project.start_year)
          )
        ) {
          errs.projects =
            'All projects must have a valid end year or be marked as current';
          break;
        }
        if (project.description && project.description.trim().length > 150) {
          errs.projects = 'Project descriptions must be 150 characters or less';
          break;
        }
        if (project.frameworks.length === 0) {
          errs.frameworks = 'Select at least one framework';
        }
      }
    }

    if (step === 3) {
      setErrors(errs);
      return Object.keys(errs).length === 0;
    }

    if (form.skills.length === 0) {
      for (const skill of form.skills) {
        if (skill.frameworks.length === 0) {
          errs.frameworks = 'Select at least one framework';
        }
        if (
          !skill.self_score ||
          Number(skill.self_score) < 1 ||
          Number(skill.self_score) > 10
        ) {
          errs.skills = 'All skills must have a self score between 1 and 10';
          break;
        }
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = async () => {
    const isValid = await validate();
    if (isValid) {
      setStep((s) => (s >= 4 ? 4 : s + 1));
    }
  };

  const handleBack = () => {
    setStep((s) => (s <= 0 ? 0 : s - 1));
  };

  const handleSubmit = async () => {
    const isValid = await validate();
    if (!isValid) return;
    try {
      setSubmitting(true);
      await inviteTalent.mutateAsync({
        email: form.email.trim(),
        phonenumber: form.phonenumber.trim(),
        name: form.name.trim(),
        dob: form.dob ? new Date(form.dob) : null,
        country: form.country.trim(),
        title:
          form.title && form.title.trim() !== '' ? form.title.trim() : null,
        nationality: form.nationality.trim(),
        resume: form.resume,
        experiences: form.experiences,
        projects: form.projects,
        skills: form.skills,
      });
      enqueueSnackbar('Talent invited successfully', {
        variant: 'success',
      });
      onClose();
      setForm(defaultFormState);
      setStep(0);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.data?.message || err.message || err;
      console.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (inviteTalent.error) {
      const serviceError = inviteTalent.error;
      const errorMessage =
        serviceError.response?.data?.message ||
        serviceError.data?.message ||
        serviceError.message ||
        serviceError;
      enqueueSnackbar(errorMessage, { variant: 'error' });
      setStep(0);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (submitting) setSubmitting(false);
    }
  }, [inviteTalent.error, submitting, enqueueSnackbar]);

  const forms = useMemo(() => {
    switch (step) {
      case 0:
        return (
          <>
            <Alert severity='info' sx={{ mb: 2 }}>
              <Typography variant='body2'>
                Inviting a talent will send them an email invitation to join the
                platform.
              </Typography>
            </Alert>

            <FormSection
              title='Talent Identifiers'
              icon={<Person color='primary' fontSize='small' />}
            >
              <LabeledInput label='Email Address' required>
                <TextField
                  id='email'
                  name='email'
                  fullWidth
                  size='small'
                  placeholder='john@example.com'
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  error={Boolean(errors.email)}
                  helperText={errors.email}
                />
              </LabeledInput>

              <LabeledInput label='Phone Number'>
                <TextField
                  id='phonenumber'
                  name='phonenumber'
                  fullWidth
                  size='small'
                  type='tel'
                  placeholder='Enter active phone number'
                  value={form.phonenumber}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      phonenumber: e.target.value,
                    }));
                    setErrors((prev) => ({ ...prev, phonenumber: undefined }));
                  }}
                  error={Boolean(errors.phonenumber)}
                  helperText={
                    errors.phonenumber ??
                    'Include country code, e.g. +65xxxxx...'
                  }
                />
              </LabeledInput>
            </FormSection>
          </>
        );
      case 1:
        return (
          <>
            <Alert severity='info' sx={{ mb: 2 }}>
              <Typography variant='body2'>
                You can only set the information once in this invitation form,
                after that, only the invited talents can update their profile,
                so please ensure that all details are accurate before sending
                the invitation.
              </Typography>
            </Alert>

            <BasicInformationForm
              form={form}
              errors={errors}
              setForm={setForm}
              setErrors={setErrors}
            />
          </>
        );
      case 2:
        return (
          <ExperienceForm
            form={form}
            errors={errors}
            setForm={setForm}
            setErrors={setErrors}
          />
        );
      case 3:
        return (
          <ProjectForm
            form={form}
            errors={errors}
            setForm={setForm}
            setErrors={setErrors}
          />
        );
      case 4:
        return (
          <SkillForm
            form={form}
            errors={errors}
            setForm={setForm}
            setErrors={setErrors}
          />
        );
      default:
        return null;
    }
  }, [step, form, errors]);

  return (
    <Dialog
      id='talent-invite-dialog'
      open={open}
      onClose={onClose}
      maxWidth={step === 0 ? 'sm' : 'md'}
      fullWidth
      PaperProps={{ sx: { borderRadius: 2 } }}
      disableCloseButton
    >
      <DialogTitle>
        <Stack
          direction='row'
          alignItems='center'
          justifyContent='space-between'
        >
          <Typography>Invite Talent</Typography>
          <IconButton onClick={onClose} disabled={submitting || checkingEmail}>
            <Close />
          </IconButton>
        </Stack>
      </DialogTitle>
      <DialogContent>{forms}</DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button
          onClick={step <= 0 ? onClose : handleBack}
          variant='outlined'
          sx={{ textTransform: 'none' }}
          disabled={submitting || checkingEmail}
        >
          {step <= 0 ? 'Cancel' : 'Back'}
        </Button>
        <Button
          onClick={step >= 4 ? handleSubmit : handleNext}
          variant='contained'
          sx={{ textTransform: 'none' }}
          disabled={submitting || checkingEmail}
        >
          {step >= 4 ? 'Invite Talent' : 'Next'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
