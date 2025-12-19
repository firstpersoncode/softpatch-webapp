'use client';

import { useState } from 'react';
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stack,
} from '@mui/material';
import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material';

export default function FAQSection({ categories }) {
  const [expanded, setExpanded] = useState(false);

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Stack spacing={4} sx={{ mb: 8 }}>
      {categories.map((category) => (
        <Box key={category.id}>
          <Stack spacing={1}>
            {category.questions.map((faq, index) => (
              <Accordion
                key={`${category.id}-${index}`}
                expanded={expanded === `${category.id}-${index}`}
                onChange={handleAccordionChange(`${category.id}-${index}`)}
                sx={{
                  boxShadow: 'none',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: '8px !important',
                  '&:before': { display: 'none' },
                  mb: 1,
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  sx={{
                    '&:hover': { bgcolor: 'action.hover' },
                    borderRadius: 1,
                  }}
                >
                  <Typography sx={{ fontWeight: 500 }}>
                    {faq.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.7,
                    }}
                    dangerouslySetInnerHTML={{ __html: faq.answer }}
                  />
                </AccordionDetails>
              </Accordion>
            ))}
          </Stack>
        </Box>
      ))}
    </Stack>
  );
}
