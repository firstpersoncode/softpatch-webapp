import {
  Autocomplete,
  CircularProgress,
  TextField,
  createFilterOptions,
} from '@mui/material';
import { forwardRef, useState } from 'react';
import { useGetAgencyLabels } from '@/services/recruiter/agency';

const filter = createFilterOptions();

export default forwardRef(function LabelSelect(
  {
    value,
    color = 'primary',
    label,
    placeholder,
    onChange,
    error,
    helperText,
    multiple = true,
    disableCloseOnSelect = false,
    textFieldProps,
    limitTags,
  },
  ref
) {
  const [open, setOpen] = useState(false);
  const {
    data: labels = [],
    status,
    error: _error,
  } = useGetAgencyLabels({ enabled: open });

  const loading = open && status === 'pending';
  
  return (
    <Autocomplete
      color={color}
      limitTags={limitTags}
      multiple={multiple}
      isOptionEqualToValue={(option, value) => option?.name === value?.name}
      value={value}
      getOptionLabel={(option) => {
        if (option.label) {
          return option.label;
        }

        return option.name;
      }}
      options={labels}
      filterOptions={(options, params) => {
        const filtered = filter(options, params);
        const { inputValue } = params;

        const isExisting = options.some((option) => inputValue === option.name);
        if (inputValue !== '' && !isExisting) {
          filtered.push({
            label: inputValue,
            name: inputValue,
          });
        }

        return filtered;
      }}
      loading={loading}
      onChange={onChange}
      disableClearable
      disableCloseOnSelect={disableCloseOnSelect}
      ChipProps={{ color }}
      open={open}
      onOpen={() => {
        setOpen(true);
      }}
      onClose={() => {
        setOpen(false);
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          {...textFieldProps}
          inputRef={ref}
          color={color}
          fullWidth
          label={label}
          placeholder={placeholder}
          error={error | !!_error}
          helperText={
            helperText ||
            (_error
              ? _error.response?.data?.message ||
                _error.data?.message ||
                _error.message ||
                _error
              : '')
          }
          InputProps={{
            ...params.InputProps,
            ...textFieldProps?.InputProps,
            endAdornment: (
              <>
                {loading ? (
                  <CircularProgress color='inherit' size={20} />
                ) : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
        />
      )}
    />
  );
});
