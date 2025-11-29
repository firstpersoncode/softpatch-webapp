import {
  Autocomplete,
  CircularProgress,
  TextField,
  createFilterOptions,
} from '@mui/material';
import { forwardRef, useState } from 'react';
import { useGetOpeningLabels } from '@/services/recruiter/opening';
import { useGetOpeningPipelineLabels } from '@/services/recruiter/opening-pipeline';

const filter = createFilterOptions();

export default forwardRef(function LabelSelect(
  {
    pipelineId,
    isLoading,
    value,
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
  } = useGetOpeningPipelineLabels({ enabled: open, id: pipelineId });

  const loading = open && status === 'pending';

  return (
    <Autocomplete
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
      loading={isLoading || loading}
      onChange={onChange}
      disableClearable
      disableCloseOnSelect={disableCloseOnSelect}
      ChipProps={{ color: 'primary' }}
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
                {isLoading || loading ? (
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
