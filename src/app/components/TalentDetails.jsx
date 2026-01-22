'use client';

import {
  Box,
  Typography,
  Grid,
  Stack,
  Button,
  Chip,
  Divider,
  useTheme,
} from '@mui/material';
import {
  InsertDriveFileOutlined,
  Download as DownloadIcon,
} from '@mui/icons-material';
import Link from 'next/link';
import { useMemo } from 'react';

function skillLevelColor(score, theme) {
  if (score <= 3)
    return {
      bgcolor: theme.palette.grey[300],
      color: theme.palette.text.primary,
    };
  if (score <= 5) return { bgcolor: theme.palette.info.main, color: '#fff' };
  return { bgcolor: theme.palette.success.main, color: '#fff' };
}

const SkillChip = ({ skill }) => {
  const theme = useTheme();
  const score = useMemo(() => {
    if (!skill.assessments?.length) return 0;
    return (
      skill.assessments.reduce((acc, curr) => acc + curr.score, 0) /
      skill.assessments.length
    );
  }, [skill]);
  const style = skillLevelColor(score, theme);

  return (
    <Chip
      label={`${
        skill.frameworks?.[0]?.name ?? skill.name ?? 'Unknown'
      } (${score})`}
      size='small'
      sx={{
        fontWeight: 600,
        bgcolor: style.bgcolor,
        color: style.color,
      }}
    />
  );
};

export default function TalentDetails({ talent }) {
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const user = useMemo(() => {
    return talent.user || {};
  }, [talent]);

  const profile = useMemo(() => {
    return talent.profile || {};
  }, [talent]);

  const resume = useMemo(() => {
    return talent.resumes?.length > 0 ? talent.resumes[0] : null;
  }, [talent]);

  return (
    <Box sx={{ py: 2 }}>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            variant='caption'
            color='text.secondary'
            sx={{ mb: 0.5, display: 'block' }}
          >
            Full Name
          </Typography>
          <Typography variant='body1' fontWeight={500}>
            {profile.name || 'N/A'}
          </Typography>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            variant='caption'
            color='text.secondary'
            sx={{ mb: 0.5, display: 'block' }}
          >
            Email
          </Typography>
          <Typography variant='body1' fontWeight={500}>
            {user.email || 'N/A'}
          </Typography>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            variant='caption'
            color='text.secondary'
            sx={{ mb: 0.5, display: 'block' }}
          >
            Phone Number
          </Typography>
          <Typography variant='body1' fontWeight={500}>
            {user.phonenumber || 'N/A'}
          </Typography>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            variant='caption'
            color='text.secondary'
            sx={{ mb: 0.5, display: 'block' }}
          >
            Date of Birth
          </Typography>
          <Typography variant='body1'>{formatDate(profile.dob)}</Typography>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            variant='caption'
            color='text.secondary'
            sx={{ mb: 0.5, display: 'block' }}
          >
            Country of Residence
          </Typography>
          <Typography variant='body1'>{profile.country || 'N/A'}</Typography>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            variant='caption'
            color='text.secondary'
            sx={{ mb: 0.5, display: 'block' }}
          >
            Nationality
          </Typography>
          <Typography variant='body1'>
            {profile.nationality || 'N/A'}
          </Typography>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            variant='caption'
            color='text.secondary'
            sx={{ mb: 0.5, display: 'block' }}
          >
            Job Title
          </Typography>
          <Typography variant='body1'>{profile.title || 'N/A'}</Typography>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Typography
            variant='caption'
            color='text.secondary'
            sx={{ mb: 0.5, display: 'block' }}
          >
            About Me
          </Typography>
          <Typography variant='body2' sx={{ whiteSpace: 'pre-wrap' }}>
            {profile.about || 'No information provided'}
          </Typography>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Typography
            variant='caption'
            color='text.secondary'
            sx={{ mb: 1, display: 'block' }}
          >
            Resume
          </Typography>
          {resume ? (
            <Stack direction='row' spacing={2} alignItems='center'>
              <Chip
                icon={<InsertDriveFileOutlined />}
                label={resume.name}
                variant='outlined'
                sx={{ maxWidth: '300px' }}
              />
              <Button
                component={Link}
                href={resume.location}
                target='_blank'
                size='small'
                startIcon={<DownloadIcon />}
                sx={{ textTransform: 'none' }}
              >
                Download
              </Button>
            </Stack>
          ) : (
            <Typography variant='body2' color='text.secondary'>
              No resume uploaded
            </Typography>
          )}
        </Grid>
      </Grid>

      {/* Skills Section */}
      {talent.skills && talent.skills.length > 0 && (
        <>
          <Divider sx={{ my: 3 }} />
          <Box>
            <Typography variant='h6' gutterBottom>
              Skills
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {talent.skills.map((skill, index) => (
                <SkillChip key={index} skill={skill} />
              ))}
            </Box>
          </Box>
        </>
      )}

      {/* Experiences Section */}
      {talent.experiences && talent.experiences.length > 0 && (
        <>
          <Divider sx={{ my: 3 }} />
          <Box>
            <Typography variant='h6' gutterBottom>
              Work Experience
            </Typography>
            <Stack spacing={2.5}>
              {talent.experiences.map((exp, index) => (
                <Box key={index}>
                  <Typography variant='subtitle1' fontWeight={600}>
                    {exp.position}
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    {exp.company} • {exp.start_year}
                    {exp.end_year ? ` - ${exp.end_year}` : ' - Present'}
                  </Typography>
                  {exp.frameworks && exp.frameworks.length > 0 && (
                    <Box
                      sx={{
                        mt: 1,
                        display: 'flex',
                        gap: 0.5,
                        flexWrap: 'wrap',
                      }}
                    >
                      {exp.frameworks.map((framework, i) => (
                        <Chip
                          key={i}
                          label={framework.name || framework}
                          size='small'
                          variant='outlined'
                        />
                      ))}
                    </Box>
                  )}
                  {exp.description && (
                    <Typography variant='body2' sx={{ mt: 1 }}>
                      {exp.description}
                    </Typography>
                  )}
                </Box>
              ))}
            </Stack>
          </Box>
        </>
      )}

      {/* Projects/Portfolio Section */}
      {talent.projects && talent.projects.length > 0 && (
        <>
          <Divider sx={{ my: 3 }} />
          <Box>
            <Typography variant='h6' gutterBottom>
              Projects & Portfolio
            </Typography>
            <Stack spacing={2.5}>
              {talent.projects.map((project, index) => (
                <Box key={index}>
                  <Typography variant='subtitle1' fontWeight={600}>
                    {project.name}
                  </Typography>
                  {project.link && (
                    <Link href={project.link} target='_blank' rel='noopener noreferrer'>
                      <Typography
                        variant='caption'
                        sx={{
                          textDecoration: 'underline',
                          color: 'primary.main',
                          cursor: 'pointer',
                        }}
                      >
                        {project.link}
                      </Typography>
                    </Link>
                  )}
                  <Typography variant='body2' color='text.secondary'>
                    {project.start_year}
                    {project.end_year ? ` - ${project.end_year}` : ' - Present'}
                  </Typography>
                  {project.frameworks && project.frameworks.length > 0 && (
                    <Box
                      sx={{
                        mt: 1,
                        display: 'flex',
                        gap: 0.5,
                        flexWrap: 'wrap',
                      }}
                    >
                      {project.frameworks.map((framework, i) => (
                        <Chip
                          key={i}
                          label={framework.name || framework}
                          size='small'
                          variant='outlined'
                        />
                      ))}
                    </Box>
                  )}
                  {project.description && (
                    <Typography variant='body2' sx={{ mt: 1 }}>
                      {project.description}
                    </Typography>
                  )}
                </Box>
              ))}
            </Stack>
          </Box>
        </>
      )}
    </Box>
  );
}
