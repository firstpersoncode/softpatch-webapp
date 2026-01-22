'use client';

import { TIMEZONES } from '@/app/utils/timezones';
import { Autocomplete, TextField } from '@mui/material';
import { forwardRef } from 'react';

export default forwardRef(function TimeZoneSelect(
  {
    value,
    size,
    label,
    placeholder,
    onChange,
    error,
    helperText,
    InputProps,
    ...props
  },
  ref
) {
  return (
    <Autocomplete
      fullWidth
      size={size}
      isOptionEqualToValue={(option, value) => option?.label === value?.label}
      getOptionLabel={(option) => option.label}
      options={TIMEZONES}
      onChange={onChange}
      disableClearable
      value={{ label: value }}
      {...props}
      renderInput={(params) => (
        <TextField
          {...params}
          inputRef={ref}
          fullWidth
          label={label}
          placeholder={placeholder}
          error={error}
          helperText={helperText}
          InputProps={{
            ...params.InputProps,
            ...InputProps,
            endAdornment: <>{params.InputProps.endAdornment}</>,
          }}
        />
      )}
    />
  );
});
