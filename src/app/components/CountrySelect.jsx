import { COUNTRIES } from '@/app/utils/countries';
import { Autocomplete, TextField } from '@mui/material';
import { forwardRef } from 'react';

export default forwardRef(function CountrySelect(
  { value, label, placeholder, onChange, error, helperText, disabled, ...props },
  ref
) {
  return (
    <Autocomplete
      {...props.autoCompleteProps}
      disabled={disabled}
      fullWidth
      isOptionEqualToValue={(option, value) => option?.label === value?.label}
      getOptionLabel={(option) => option.label}
      options={COUNTRIES}
      onChange={onChange}
      disableClearable
      value={{ label: value }}
      renderInput={(params) => (
        <TextField
          id={props.id}
          name={props.name}
          {...params}
          {...props.textFieldProps}
          inputRef={ref}
          fullWidth
          label={label}
          placeholder={placeholder}
          error={error}
          helperText={helperText}
          InputProps={{
            ...params.InputProps,
            endAdornment: <>{params.InputProps.endAdornment}</>,
          }}
        />
      )}
    />
  );
});
