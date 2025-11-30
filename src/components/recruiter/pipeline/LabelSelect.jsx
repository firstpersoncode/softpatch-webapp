'use client';

import {
  Autocomplete,
  CircularProgress,
  TextField,
  createFilterOptions,
} from '@mui/material';
import { forwardRef, useState } from 'react';
import { useGetOpeningPipelineLabels } from '@/services/recruiter/opening-pipeline';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';

const filter = createFilterOptions();

export default forwardRef(function LabelSelect(
  {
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
    openingPipeline: { data: pipeline, query: pipelineQuery },
  } = useRecruiterProvider();
  const {
    data: labels = [],
    status,
    error: _error,
  } = useGetOpeningPipelineLabels({
    enabled: open && !!pipeline,
    id: pipeline?.id,
  });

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
      loading={pipelineQuery.isFetching || loading}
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
                {pipelineQuery.isFetching || loading ? (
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
