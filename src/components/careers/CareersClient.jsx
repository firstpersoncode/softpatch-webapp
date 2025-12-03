'use client';

import { useState } from 'react';
import { Container, Stack, Grid } from '@mui/material';
import JobFilters from './JobFilters';
import JobCard from './JobCard';
import NoResults from './NoResults';

export default function CareersClient({ jobs, departments, locations }) {
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredJobs = jobs.filter((job) => {
    const matchesDepartment =
      selectedDepartment === 'all' || job.department === selectedDepartment;
    const matchesLocation =
      selectedLocation === 'all' || job.location === selectedLocation;
    const matchesSearch =
      searchQuery === '' ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some((skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase())
      );

    return matchesDepartment && matchesLocation && matchesSearch;
  });

  return (
    <Container maxWidth="lg" sx={{ pb: 10 }}>
      <Stack spacing={4}>
        <JobFilters
          departments={departments}
          locations={locations}
          selectedDepartment={selectedDepartment}
          selectedLocation={selectedLocation}
          searchQuery={searchQuery}
          onDepartmentChange={setSelectedDepartment}
          onLocationChange={setSelectedLocation}
          onSearchChange={setSearchQuery}
        />

        {filteredJobs.length > 0 ? (
          <Grid container spacing={3}>
            {filteredJobs.map((job) => (
              <Grid size={{ xs: 12, md: 6 }} key={job.id}>
                <JobCard job={job} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <NoResults />
        )}
      </Stack>
    </Container>
  );
}
