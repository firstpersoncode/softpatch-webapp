import Logo from '@/components/Logo';
import ApplyButton from '@/components/openings/details/ApplyButton';
import BackButton from '@/components/openings/details/BackButton';
import { getOpeningBySlug, getOpenings } from '@/services/opening';
import {
  AttachMoney,
  Business,
  Code,
  Email,
  Language,
  LocationOn,
  Schedule,
  Work,
} from '@mui/icons-material';
import {
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import Link from 'next/link';
import { cache } from 'react';
import Markdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';

const withCacheGetOpenings = cache(getOpenings);
const withCacheGetOpeningBySlug = cache(getOpeningBySlug);

export async function generateMetadata({ params }, parent) {
  const { slug } = await params;

  try {
    const job = await withCacheGetOpeningBySlug(slug);
    const previousImages = (await parent).openGraph?.images || [];

    return {
      title: job.title,
      description: `Apply for the position of ${job.title} at ${
        job.company?.name || 'our company'
      }. Join us and be part of an exciting journey!`,
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/openings/${slug}`,
      openGraph: {
        images: [
          process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
          ...previousImages,
        ],
      },
    };
  } catch (error) {
    return {
      title: 'Job Not Found',
    };
  }
}

export async function generateStaticParams() {
  const jobs = await withCacheGetOpenings({
    page: 1,
    limit: 1000,
  });

  if (jobs && jobs.length > 0) {
    return jobs.map((job) => ({
      slug: job.slug,
    }));
  }

  return [];
}

const Header = () => {
  return (
    <Box
      component='header'
      sx={{
        height: 64,
        py: 3,
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        position: 'sticky',
        top: 0,
        width: '100%',
        backgroundColor: 'background.paper',
        zIndex: 500,
      }}
    >
      <BackButton />

      <Link href='/openings'>
        <Button
          variant='text'
          sx={{ minWidth: 'auto', textTransform: 'none', p: 0 }}
        >
          <Logo />
        </Button>
      </Link>
      <Box sx={{ flexGrow: 1 }} />
    </Box>
  );
};

const Section = ({ title, icon, children }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        mb: 3,
        borderRadius: 1,
        border: '1px solid',
        borderColor: 'divider',
        overflow: 'hidden',
      }}
    >
      <Stack
        direction='row'
        alignItems='center'
        spacing={1.5}
        sx={{
          px: 2.5,
          py: 2,
          borderBottom: '1px solid',
          borderColor: 'grey.50',
          bgcolor: 'grey.25',
        }}
      >
        <Box sx={{ color: 'primary.main', display: 'flex' }}>{icon}</Box>
        <Typography
          variant='h6'
          sx={{
            fontSize: '0.875rem',
            fontWeight: '600',
            color: 'grey.900',
          }}
        >
          {title}
        </Typography>
      </Stack>
      <Box sx={{ p: 2.5, whiteSpace: 'pre-line', wordBreak: 'break-word' }}>
        {children}
      </Box>
    </Paper>
  );
};

const InfoItem = ({ label, value, icon }) => {
  if (!value) return null;

  return (
    <Stack direction='row' spacing={1.5} alignItems='flex-start' sx={{ mb: 2 }}>
      {icon && <Box sx={{ color: 'grey.500', display: 'flex' }}>{icon}</Box>}
      <Box>
        <Typography
          variant='caption'
          sx={{
            color: 'grey.500',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontWeight: '500',
            fontSize: '0.65rem',
            display: 'block',
            mb: 0.25,
          }}
        >
          {label}
        </Typography>
        <Typography
          variant='body2'
          sx={{
            color: 'grey.900',
            fontWeight: '500',
            fontSize: '0.8rem',
          }}
        >
          {value}
        </Typography>
      </Box>
    </Stack>
  );
};

export default async function JobPage({ params }) {
  const { slug } = await params;

  try {
    const job = await withCacheGetOpeningBySlug(slug);

    const formatSalary = () => {
      if (!job?.salary_min) return 'N/A';

      const salaryMin = job.salary_min.toLocaleString('en-US', {
        style: 'currency',
        currency: job.salary_currency ?? 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      });

      if (!job.salary_max) {
        return salaryMin;
      }

      const salaryMax = job.salary_max.toLocaleString('en-US', {
        style: 'currency',
        currency: job.salary_currency ?? 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      });

      return `${salaryMin} - ${salaryMax}`;
    };

    const getAllFrameworks = () => {
      if (!job) return [];

      return [
        ...(job.frameworks || []),
        ...(job.custom_frameworks || []).map((cf) => ({ name: cf.name })),
      ];
    };

    const getAllOptionalFrameworks = () => {
      if (!job) return [];

      const optional = [
        ...(job.optional_frameworks || []),
        ...(job.optional_custom_frameworks || []).map((cf) => ({
          name: cf.name,
        })),
      ];

      return optional;
    };

    return (
      <Box sx={{ overflow: 'auto', height: '100vh' }}>
        <Container maxWidth='lg' sx={{ pb: 4 }}>
          <Header />

          <Paper
            elevation={2}
            sx={{
              mb: 3,
              borderRadius: 1,
              border: '1px solid',
              borderColor: 'grey.100',
              backgroundImage:
                'linear-gradient(to right, rgba(240,245,255,0.6), rgba(240,245,255,0.2))',
              position: { xs: 'static', sm: 'sticky' },
              top: 64,
              zIndex: 400,
            }}
          >
            <Box sx={{ p: { xs: 2.5, md: 3 } }}>
              <Stack
                direction='row'
                alignItems='flex-start'
                justifyContent='space-between'
                spacing={2}
              >
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    variant='h4'
                    sx={{
                      fontSize: { xs: '.85rem', sm: '1.5rem' },
                      fontWeight: '600',
                      color: 'grey.900',
                      mb: 1,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {job.title}
                  </Typography>

                  {job.company?.name && (
                    <Typography
                      variant='h6'
                      sx={{
                        fontSize: '.8rem',
                        color: 'grey.600',
                        fontWeight: '400',
                        // mb: 2,
                      }}
                    >
                      at {job.company.name}
                    </Typography>
                  )}

                  {/* <Stack direction='row' spacing={1} flexWrap='wrap' useFlexGap>
                    <Chip
                      icon={<LocationOn sx={{ fontSize: '0.75rem' }} />}
                      label={job.location}
                      size='small'
                      variant='outlined'
                      sx={{ fontSize: '0.7rem' }}
                    />
                    <Chip
                      icon={<Work sx={{ fontSize: '0.75rem' }} />}
                      label={job.work_setup}
                      size='small'
                      variant='outlined'
                      sx={{ fontSize: '0.7rem' }}
                    />
                    <Chip
                      icon={<Schedule sx={{ fontSize: '0.75rem' }} />}
                      label={job.job_arrangement}
                      size='small'
                      variant='outlined'
                      sx={{ fontSize: '0.7rem' }}
                    />
                    <Chip
                      // icon={<AttachMoney sx={{ fontSize: '0.75rem' }} />}
                      label={formatSalary()}
                      size='small'
                      variant='outlined'
                      sx={{ fontSize: '0.7rem' }}
                    />
                  </Stack> */}
                </Box>

                <Box sx={{ ml: 2, display: 'flex', alignItems: 'flex-start' }}>
                  <ApplyButton job={job} />
                </Box>
              </Stack>
            </Box>
          </Paper>

          <Grid container spacing={3} sx={{}}>
            <Grid size={{ xs: 12, sm: 7.5 }}>
              {/* Job Description (left column) */}
              <Section title='Job Description' icon={<Work fontSize='small' />}>
                <Box
                  sx={{
                    color: 'grey.700',
                    lineHeight: 1.6,
                    fontSize: '0.8rem',
                    '& p': { mb: 1.5, fontSize: '0.8rem' },
                    '& ul, & ol': { pl: 2, mb: 1.5 },
                    '& li': { mb: 0.5, fontSize: '0.8rem' },
                    '& h1, & h2, & h3, & h4, & h5, & h6': {
                      fontWeight: 600,
                      mb: 1,
                      mt: 1.5,
                      fontSize: '0.875rem',
                    },
                    '& strong': { fontWeight: 600 },
                    '& em': { fontStyle: 'italic' },
                    '& code': {
                      bgcolor: 'grey.100',
                      px: 0.5,
                      py: 0.25,
                      borderRadius: 0.5,
                      fontSize: '0.75rem',
                    },
                    '& pre': {
                      bgcolor: 'grey.50',
                      p: 1.5,
                      borderRadius: 1,
                      overflow: 'auto',
                    },
                  }}
                >
                  <Markdown rehypePlugins={[rehypeRaw]}>
                    {job.description}
                  </Markdown>
                </Box>
              </Section>
            </Grid>

            <Grid size={{ xs: 12, sm: 4.5 }}>
              {/* Right column: stacked blocks for all other info */}

              {/* Job Requirements */}
              <Section
                title='Requirements'
                icon={<Language fontSize='small' />}
              >
                <InfoItem
                  label='Years of Experience'
                  value={`${job.years_of_experience} years`}
                  icon={<Work fontSize='small' />}
                />
                <InfoItem
                  label='Location'
                  value={job.location}
                  icon={<LocationOn fontSize='small' />}
                />
                <InfoItem
                  label='Timezone'
                  value={job.timezone}
                  icon={<Schedule fontSize='small' />}
                />
                <InfoItem
                  label='Work Setup'
                  value={job.work_setup}
                  icon={<Business fontSize='small' />}
                />
                <InfoItem
                  label='Job Arrangement'
                  value={job.job_arrangement}
                  icon={<Work fontSize='small' />}
                />
              </Section>

              {/* Company Information (stacked, not side-by-side) */}
              {job.company && (
                <Section title='Company' icon={<Business fontSize='small' />}>
                  <InfoItem
                    label='Company Name'
                    value={job.company.name}
                    icon={<Business fontSize='small' />}
                  />
                  <InfoItem
                    label='Contact Email'
                    value={job.company.email}
                    icon={<Email fontSize='small' />}
                  />
                  <InfoItem
                    label='Website'
                    value={
                      <Link
                        href={job.company.website}
                        target='_blank'
                        rel='noopener noreferrer'
                      >
                        <Typography
                          component='span'
                          variant='caption'
                          sx={{
                            textDecoration: 'underline',
                            color: 'primary.main',
                            fontWeight: 600,
                          }}
                        >
                          {job.company.website}
                        </Typography>
                      </Link>
                    }
                    icon={<Language fontSize='small' />}
                  />
                  <InfoItem
                    label='Office'
                    value={
                      <>
                        <Typography component='span' variant='body2'>
                          {job.company.address}
                        </Typography>
                        <Divider
                          component='span'
                          sx={{ my: 0.5, display: 'block' }}
                        />
                        <Stack
                          component='span'
                          direction='row'
                          spacing={1}
                          alignItems='center'
                        >
                          <Language
                            fontSize='small'
                            sx={{
                              color: 'grey.400',
                            }}
                          />
                          <Typography component='span' variant='body2'>
                            {job.company.country}
                          </Typography>
                        </Stack>
                      </>
                    }
                    icon={<LocationOn fontSize='small' />}
                  />
                </Section>
              )}

              {/* Required Stacks */}
              {getAllFrameworks().length > 0 && (
                <Section
                  title='Required Stacks'
                  icon={<Code fontSize='small' />}
                >
                  <Stack direction='row' spacing={1} flexWrap='wrap' useFlexGap>
                    {getAllFrameworks().map((framework, index) => (
                      <Chip
                        key={index}
                        label={framework.name || framework}
                        size='small'
                        sx={{
                          height: '24px',
                          fontSize: '0.7rem',
                          fontWeight: '500',
                          bgcolor: 'primary.50',
                          color: 'primary.700',
                          border: '1px solid',
                          borderColor: 'primary.200',
                          '& .MuiChip-label': { px: 1 },
                        }}
                      />
                    ))}
                  </Stack>
                </Section>
              )}

              {/* Nice to Have Stacks */}
              {getAllOptionalFrameworks().length > 0 && (
                <Section
                  title='Nice to Have Stacks'
                  icon={<Code fontSize='small' color='disabled' />}
                >
                  <Stack direction='row' spacing={1} flexWrap='wrap' useFlexGap>
                    {getAllOptionalFrameworks().map((framework, index) => (
                      <Chip
                        key={index}
                        label={framework.name || framework}
                        size='small'
                        sx={{
                          height: '24px',
                          fontSize: '0.7rem',
                          fontWeight: '500',
                          bgcolor: 'grey.50',
                          color: 'grey.700',
                          border: '1px solid',
                          borderColor: 'grey.200',
                          '& .MuiChip-label': { px: 1 },
                        }}
                      />
                    ))}
                  </Stack>
                </Section>
              )}

              <Section
                title='Compensation'
                icon={<AttachMoney fontSize='small' />}
              >
                <InfoItem
                  label='Salary Range'
                  value={formatSalary()}
                  // icon={<AttachMoney fontSize='small' />}
                />
                {/* <InfoItem label='Currency' value={job.salary_currency} /> */}
                <InfoItem
                  label='Payment Frequency'
                  value={job.salary_frequency}
                />
              </Section>
            </Grid>
          </Grid>

          {/* <pre>{JSON.stringify(job, null, 2)}</pre> */}
        </Container>
      </Box>
    );
  } catch (error) {
    return (
      <Container maxWidth='md' sx={{ pb: 4 }}>
        <Header />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '60vh',
          }}
        >
          <Typography variant='h6' sx={{ textAlign: 'center' }}>
            Oops, something went wrong!
          </Typography>
          <Typography
            variant='caption'
            sx={{
              textAlign: 'center',
              color: 'grey.500',
              display: 'block',
              mt: 1,
            }}
          >
            {error.message}
          </Typography>
        </Box>
      </Container>
    );
  }
}
