'use client';

import { Box, Typography } from '@mui/material';
import dynamic from 'next/dynamic';
import { forwardRef } from 'react';
// import ReactQuill from 'react-quill';
const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

export default forwardRef(function RichTextField(
  { name, id, value, error, helperText, onChange },
  ref
) {
  return (
    <Box
      component='label'
      htmlFor={name || id}
      sx={{
        display: 'block',
        mb: 3,
        '& .quill': {
          '& .ql-toolbar.ql-snow': {
            borderColor: error ? 'error.main' : 'grey.300',
            borderTopLeftRadius: '8px',
            borderTopRightRadius: '8px',
          },
          '& .ql-container.ql-snow': {
            borderColor: error ? 'error.main' : 'grey.300',
            borderBottomLeftRadius: '8px',
            borderBottomRightRadius: '8px',
          },
          '& .ql-editor': {
            minHeight: '200px',
            fontSize: '0.875rem',
            lineHeight: 1.6,
          },
        },
      }}
    >
      <ReactQuill
        ref={ref}
        theme='snow'
        modules={{
          toolbar: [
            [{ header: [1, 2, 3, 4, false] }, { size: ['small', false, 'large', 'huge'] }],
            ['bold', 'italic', 'underline', 'strike', 'blockquote'],
            [{ color: [] }, { background: [] }],
            [
              { list: 'ordered' },
              { list: 'bullet' },
              { indent: '-1' },
              { indent: '+1' },
            ],
            ['link'],

            // ['clean'],
          ],
          // autoDetectUrl: true,
          clipboard: {
            matchVisual: false,
          },
        }}
        value={value}
        onChange={(v) => {
          const cleanedValue = v
            .replace(/<[^>]+>/g, '')
            .replace(/\s+/g, '')
            .trim();
          const isEmpty = !cleanedValue;
          onChange(isEmpty ? '' : v);
        }}
      />
      {helperText && (
        <Typography
          color={error ? 'error.main' : 'text.secondary'}
          variant='caption'
          sx={{ mt: 0.5, display: 'block' }}
        >
          {helperText}
        </Typography>
      )}
    </Box>
  );
});
