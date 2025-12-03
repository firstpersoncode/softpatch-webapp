'use client';

import { useState } from 'react';
import { Container, Stack } from '@mui/material';
import HeroSection from './HeroSection';
import TagFilters from './TagFilters';
import CaseStudyCard from './CaseStudyCard';

export default function CaseStudiesClient({ caseStudies, allTags }) {
  const [selectedTag, setSelectedTag] = useState('all');

  const filteredStudies =
    selectedTag === 'all'
      ? caseStudies
      : caseStudies.filter((study) => study.tags.includes(selectedTag));

  return (
    <>
      <HeroSection />

      <Container maxWidth="lg" sx={{ pb: 10 }}>
        <TagFilters
          tags={allTags}
          selectedTag={selectedTag}
          onTagChange={setSelectedTag}
        />

        <Stack spacing={6}>
          {filteredStudies.map((study, index) => (
            <CaseStudyCard key={study.id} study={study} index={index} />
          ))}
        </Stack>
      </Container>
    </>
  );
}
