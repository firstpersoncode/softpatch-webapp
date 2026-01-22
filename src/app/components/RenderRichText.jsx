import { Box } from '@mui/material';
import Markdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';

export default function RenderRichText({ content }) {
  return (
    <Box
      sx={{
        // fontSize: '0.8rem',
        '& p': {
          mb: 1.5,
          // fontSize: '0.8rem',
          // color: 'grey.700',
          lineHeight: 1.6,
        },
        '& ul, & ol': { pl: 2, mb: 1.5 },
        '& ol:has(li[data-list="bullet"])': { listStyleType: 'disc' },
        '& li': { mb: 0.5 },
        '& h1, & h2, & h3, & h4, & h5, & h6': {
          fontWeight: 600,
          mb: 1,
          mt: 1.5,
          // fontSize: '0.875rem',
        },
        '& a': { textDecoration: 'underline' },
        '& strong': { fontWeight: 600 },
        '& em': { fontStyle: 'italic' },
        '& code': {
          bgcolor: 'grey.100',
          px: 0.5,
          py: 0.25,
          borderRadius: 0.5,
          // fontSize: '0.75rem',
        },
        '& pre': {
          bgcolor: 'grey.50',
          p: 1.5,
          borderRadius: 1,
          overflow: 'auto',
        },

        '& .ql-size-small': {
          fontSize: '0.75rem',
        },
        '& .ql-size-large': {
          fontSize: '1.25rem',
        },
        '& .ql-size-huge': {
          fontSize: '1.5rem',
        }
      }}
    >
      <Markdown rehypePlugins={[rehypeRaw]}>{content}</Markdown>
    </Box>
  );
}
