import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Cake } from '@mui/icons-material';
import StepWrapper from './StepWrapper';

export default function DateOfBirthStep({ data, onComplete, onBack }) {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    dob: data?.dob ? new Date(data.dob) : null,
  });

  const [errors, setErrors] = useState({});

  const validation = () => {
    const errs = {};
    if (!form.dob) {
      errs.dob = 'Date of birth is required';
    } else {
      const today = new Date();
      const age = today.getFullYear() - form.dob.getFullYear();
      if (age < 16) {
        errs.dob = 'You must be at least 16 years old';
      }
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = () => {
    if (!validation()) return;
    
    onComplete(form);
  };

  const handleFieldClick = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleBack = () => {
    onBack(form);
  }

  useEffect(() => {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm({
        dob: data?.dob ? new Date(data.dob) : null,
      });
    }, [data]);

  return (
    <StepWrapper
      title='When were you born?'
      description='This helps us verify your identity and ensure you meet age requirements for certain opportunities.'
      icon={<Cake fontSize='large' />}
      onBack={handleBack}
      onSubmit={onSubmit}
    >
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <DatePicker
          value={form.dob}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, dob: e }));
            setErrors((prev) => ({ ...prev, dob: undefined }));
          }}
          label='Date of Birth'
          openTo='year'
          views={['year', 'month', 'day']}
          maxDate={new Date()}
          // minDate={new Date('1900-01-01')}
          defaultCalendarMonth={new Date('1990-01-01')}
          open={isOpen}
          onClose={handleClose}
          slotProps={{
            textField: {
              fullWidth: true,
              error: !!errors.dob,
              helperText: errors.dob,
              readOnly: true,
              onClick: handleFieldClick,
              sx: {
                maxWidth: 300,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  cursor: 'pointer',
                  '&:hover fieldset': {
                    borderColor: 'primary.main',
                  },
                },
                '& .MuiInputBase-input': {
                  cursor: 'pointer',
                },
              },
            },
          }}
        />
      </Box>
    </StepWrapper>
  );
}
