'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import {
  Box,
  CircularProgress,
  Container,
  LinearProgress,
  useTheme,
} from '@mui/material';
// Step components
import PersonalInfoStep from '@/components/talent/profile/get-started/PersonalInfoStep';
import DateOfBirthStep from '@/components/talent/profile/get-started/DateOfBirthStep';
import LocationStep from '@/components/talent/profile/get-started/LocationStep';
import ExperienceStep from '@/components/talent/profile/get-started/ExperienceStep';
import ProjectsStep from '@/components/talent/profile/get-started/ProjectsStep';
import { PROFILE_COMPLETER_STORAGE_KEY } from '@/utils/constants';
import SkillStep from '@/components/talent/profile/get-started/SkillStep';
import { useRouter } from 'next/navigation';
import { useTalentProvider } from '@/providers/talent/TalentProvider';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useSaveProfile } from '@/services/talent/profile';

// Define all steps configuration
const STEPS = [
  { id: 'name', component: PersonalInfoStep, title: 'Personal Information' },
  { id: 'dob', component: DateOfBirthStep, title: 'Date of Birth' },
  { id: 'location', component: LocationStep, title: 'Location' },
  { id: 'experiences', component: ExperienceStep, title: 'Work Experience' },
  { id: 'projects', component: ProjectsStep, title: 'Projects' },
  { id: 'skills', component: SkillStep, title: 'Skills' },
];

const defaultFormData = {
  name: '',
  about: '',
  dob: null,
  country: '',
  nationality: '',
  title: '',
  experiences: [],
  projects: [],
  skills: [],
};

export default function GetStarted() {
  const theme = useTheme();
  const router = useRouter();
  const {
    session: { createCheckSession },
  } = useGlobalProvider();
  const {
    entity: { data: entity, query: entityQuery },
  } = useTalentProvider();
  const profile = useMemo(() => entity?.profile || null, [entity]);
  const experiences = useMemo(() => entity?.experiences || null, [entity]);
  const projects = useMemo(() => entity?.projects || null, [entity]);
  const skills = useMemo(() => entity?.skills || null, [entity]);
  const saveProfile = useSaveProfile();

  const savedData = useMemo(() => {
    if (typeof window === 'undefined') return null;

    let _formData = {
      name: profile?.name || defaultFormData.name,
      dob: profile?.dob ? new Date(profile.dob) : defaultFormData.dob,
      about: profile?.about || defaultFormData.about,
      country: profile?.country || defaultFormData.country,
      nationality: profile?.nationality || defaultFormData.nationality,
      title: profile?.title || defaultFormData.title,
      experiences:
        experiences?.length > 0 ? experiences : defaultFormData.experiences,
      projects: projects?.length > 0 ? projects : defaultFormData.projects,
      skills: skills?.length > 0 ? skills : defaultFormData.skills,
    };
    let _completedSteps = new Set();
    let _currentStep = 0;

    try {
      const savedData = localStorage.getItem(PROFILE_COMPLETER_STORAGE_KEY);
      if (savedData) {
        const parsed = JSON.parse(savedData);
        const saved = parsed.formData || {};

        _completedSteps = parsed.completedSteps || [];
        const isLastStep = Array.from(_completedSteps).length >= STEPS.length;
        _currentStep = !isLastStep
          ? STEPS.findIndex((step) => !_completedSteps.includes(step.id))
          : STEPS.length - 1;

        _formData = {
          name: saved.name || _formData.name,
          dob: saved.dob ? new Date(saved.dob) : _formData.dob,
          about: saved.about || _formData.about,
          country: saved.country || _formData.country,
          nationality: saved.nationality || _formData.nationality,
          title: saved.title || _formData.title,
          experiences:
            saved.experiences?.length > 0
              ? saved.experiences
              : _formData.experiences,
          projects:
            saved.projects?.length > 0 ? saved.projects : _formData.projects,
          skills: saved.skills?.length > 0 ? saved.skills : _formData.skills,
        };
      }
    } catch (error) {
      console.error('Error loading saved form data:', error);
    }

    return {
      formData: _formData,
      completedSteps: _completedSteps,
      currentStep: _currentStep,
    };
  }, [
    profile?.name,
    profile?.dob,
    profile?.about,
    profile?.country,
    profile?.nationality,
    profile?.title,
    experiences,
    projects,
    skills,
  ]);

  const [currentStep, setCurrentStep] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [formData, setFormData] = useState(defaultFormData);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setFormData(savedData.formData);
    setCompletedSteps(savedData.completedSteps);
    setCurrentStep(savedData.currentStep);
  }, [savedData]);

  // Save data to localStorage
  const saveToLocalStorage = useCallback((data, completed) => {
    if (!data) return;

    if (!completed) {
      try {
        completed = localStorage.getItem(PROFILE_COMPLETER_STORAGE_KEY)
          ? JSON.parse(localStorage.getItem(PROFILE_COMPLETER_STORAGE_KEY))
              .completedSteps
          : new Set();
      } catch {
        completed = new Set();
      }
    }
    const dataToSave = {
      formData: data,
      completedSteps: Array.from(completed),
      lastUpdated: new Date().toISOString(),
    };
    localStorage.setItem(
      PROFILE_COMPLETER_STORAGE_KEY,
      JSON.stringify(dataToSave)
    );
  }, []);

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'talent',
      header: {
        title: 'Welcome Back!',
        content: 'Please sign in to update your profile.',
      },
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  // Scroll to top whenever step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);

  // Mark step as completed and move to next
  const completeStep = useCallback(
    async (stepId, data) => {
      const newCompletedSteps = new Set([...completedSteps, stepId]);
      let currFormData = defaultFormData;
      setFormData((prev) => {
        currFormData = {
          ...prev,
          ...data,
        };

        // Save to localStorage with both updated data and completed steps
        saveToLocalStorage(currFormData, newCompletedSteps);
        return currFormData;
      });

      setCompletedSteps(newCompletedSteps);

      // Move to next step if not the last one
      const currentStepIndex = STEPS.findIndex((step) => step.id === stepId);
      if (currentStepIndex < STEPS.length - 1) {
        setIsTransitioning(true);
        setTimeout(() => {
          setCurrentStep(currentStepIndex + 1);
          setIsTransitioning(false);
        }, 200);
      } else {
        setSubmitting(true);
        try {
          //   await updateProfile(processForm(profile, currFormData, false));
          await saveProfile.mutateAsync({
            name: currFormData.name.trim(),
            dob: currFormData.dob ? new Date(currFormData.dob) : null,
            country: currFormData.country.trim(),
            title:
              currFormData.title && currFormData.title.trim() !== ''
                ? currFormData.title.trim()
                : null,
            nationality: currFormData.nationality.trim(),
            about:
              currFormData.about && currFormData.about.trim() !== ''
                ? currFormData.about.trim()
                : null,
            experiences: currFormData.experiences,
            projects: currFormData.projects,
            skills: currFormData.skills,
          });
          localStorage.removeItem(PROFILE_COMPLETER_STORAGE_KEY);
          router.push('/talent/home');
        } catch (err) {
          console.error(err);
        }
        setTimeout(() => {
          setSubmitting(false);
        }, 1000);
      }
    },
    [completedSteps, router, saveToLocalStorage, saveProfile]
  );

  // Go to previous step
  const goToPreviousStep = useCallback(
    (data) => {
      if (currentStep > 0) {
        setIsTransitioning(true);
        let currFormData = defaultFormData;
        setFormData((prev) => {
          currFormData = {
            ...prev,
            ...data,
          };

          // Save to localStorage with both updated data and completed steps
          saveToLocalStorage(currFormData);
          return currFormData;
        });
        setTimeout(() => {
          setCurrentStep(currentStep - 1);
          setIsTransitioning(false);
        }, 200);
      }
    },
    [currentStep, saveToLocalStorage]
  );

  // Calculate progress
  const progress = (completedSteps.size / STEPS.length) * 100;

  const CurrentStepComponent = STEPS[currentStep]?.component;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: `linear-gradient(135deg, #f8fdf7 0%, #e8f5e3 25%, #d1e7cc 50%, #b8d4b1 75%, ${theme.palette.primary.main} 100%)`,
        py: { xs: 2, sm: 4 },
      }}
    >
      {entityQuery.status === "pending" && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            bgcolor: 'rgba(255, 255, 255, 0.7)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CircularProgress />
        </Box>
      )}
      <Container maxWidth='sm'>
        {/* Progress indicator */}
        <Box
          sx={{
            mb: 4,
            p: 2,
          }}
        >
          <LinearProgress
            variant='determinate'
            value={progress}
            sx={{
              height: 8,
              borderRadius: 4,
              //   bgcolor: 'grey.100',
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
                bgcolor: 'primary.main',
              },
            }}
          />
          <Box sx={{ mt: 1, textAlign: 'center' }}>
            <Box
              component='span'
              sx={{ typography: 'body2', color: 'text.secondary' }}
            >
              Step {currentStep + 1} of {STEPS.length} • {Math.round(progress)}%
              Complete
            </Box>
          </Box>
        </Box>

        {/* Step content */}
        <Box sx={{ position: 'relative', minHeight: '60vh' }}>
          <Box
            sx={{
              opacity: isTransitioning ? 0 : 1,
              transition: 'opacity 0.2s ease-in-out',
            }}
          >
            {CurrentStepComponent && (
              <CurrentStepComponent
                data={formData}
                onComplete={(data) => completeStep(STEPS[currentStep].id, data)}
                onBack={
                  currentStep > 0 ? (data) => goToPreviousStep(data) : null
                }
                submitting={submitting}
              />
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
