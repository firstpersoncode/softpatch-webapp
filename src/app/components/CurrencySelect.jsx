import { Autocomplete, TextField } from "@mui/material";
import { forwardRef } from "react";
import { CURRENCIES } from "@/app/utils/currencies";

export default forwardRef(function CurrencySelect(
  { value, label, placeholder, onChange, error, helperText },
  ref
) {
  return (
    <Autocomplete
      isOptionEqualToValue={(option, v) => option === v}
      getOptionLabel={(option) => option}
      options={CURRENCIES}
      onChange={onChange}
      disableClearable
      value={value}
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
            endAdornment: <>{params.InputProps.endAdornment}</>,
          }}
        />
      )}
    />
  );
});
