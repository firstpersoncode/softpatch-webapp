'use client';

import { useTalentProvider } from '@/providers/talent/TalentProvider';
import {
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Box,
  Skeleton,
  Stack,
  Button,
} from '@mui/material';
import Link from 'next/link';
import { useMemo } from 'react';

const renderLevel = (level) => {
  // 0 - 3 Beginner
  // 4 - 6 Intermediate
  // 7 - 10 Advanced
  if (level >= 0 && level <= 3) return 'Beginner';
  if (level >= 4 && level <= 6) return 'Intermediate';
  if (level >= 7 && level <= 10) return 'Advanced';
  return 'Unknown';
};

const SkillTestsRecommendation = () => {
  const {
    entity: { data: entity },
  } = useTalentProvider();

  const skills = useMemo(() => entity?.skills || [], [entity]);

  const verifiedSkills = useMemo(() => {
    return skills
      .filter((skill) => {
        const assessments = skill.assessments || [];
        if (!assessments.length) return false;

        const verifiedAssessment = assessments.find(
          (assessment) => assessment.status === 'completed'
        );
        return !!verifiedAssessment;
      })
      .map((skill) => {
        const lastAssessment = skill.assessments.sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        )[0];
        return {
          ...skill,
          verified: true,
          verified_at: lastAssessment.created_at,
        };
      })
      .sort((a, b) => new Date(b.verified_at) - new Date(a.verified_at));
  }, [skills]);

  const unverifiedSkills = useMemo(() => {
    return skills
      .filter((skill) => {
        return !verifiedSkills.map((s) => s.id).includes(skill.id);
      })
      .map((skill) => ({
        ...skill,
        verified: false,
      }));
  }, [skills, verifiedSkills]);

  return (
    <Stack
      alignItems='center'
      justifyContent='center'
      spacing={4}
      sx={{ my: 15 }}
    >
      {!entity ? (
        <Skeleton variant='text' width={210} height={40} />
      ) : (
        <>
          <Typography
            sx={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}
            variant='h4'
            gutterBottom
          >
            Verify your skills
          </Typography>
          <Typography
            variant='body1'
            color='text.secondary'
            sx={{ maxWidth: 600, textAlign: 'center', fontSize: '.85rem' }}
          >
            {skills.length > 0
              ? 'Enhance your profile by verifying your skills through our comprehensive tests. Verified skills help you stand out to recruiters and demonstrate your expertise.'
              : 'You have no skills listed. Start by adding skills to your profile and then take the relevant tests to verify them.'}
          </Typography>
        </>
      )}
      <Box sx={{ width: '100%' }}>
        {skills.length > 0 ? (
          <Grid container spacing={3} justifyContent='center'>
            {[...unverifiedSkills, ...verifiedSkills].map((test, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    backgroundColor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  {!!test.verified && (
                    <Chip
                      label='Verified'
                      color='success'
                      size='small'
                      sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        zIndex: 1,
                      }}
                    />
                  )}
                  <CardContent sx={{ flexGrow: 1, textAlign: 'center', pt: 4 }}>
                    <Typography variant='h6' component='h3' gutterBottom>
                      {test.frameworks?.[0]?.name}
                    </Typography>
                    <Typography
                      variant='body2'
                      color='text.secondary'
                      sx={{ mb: 2 }}
                    >
                      {renderLevel(Number(test.self_score))}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box sx={{ textAlign: 'center' }}>
            <Button
              variant='contained'
              color='primary'
              href='/talent/profile/skills'
              LinkComponent={Link}
              sx={{ textTransform: 'none' }}
            >
              Add Skills to Profile
            </Button>
          </Box>
        )}
      </Box>
    </Stack>
  );
};

export default SkillTestsRecommendation;
