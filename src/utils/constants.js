import { format } from 'date-fns';

export const APP_NAME = 'Softpatch';
export const BASE_API_URL =
  process.env.NEXT_PUBLIC_BASE_API_URL || 'http://localhost:8000/api';
export const LOCAL_STORAGE_KEY_PREFIX = '__webapp_';
export const YEARS = Array.from(
  { length: Number(format(new Date(), 'yyyy')) - 1980 },
  (_, i) => String(i + 1 + 1980)
);
export const PROFILE_COMPLETER_STORAGE_KEY = 'profile_completer_data';
export const THEME_PRIMARY_COLOR = '#6E8F59';
export const THEME_SECONDARY_COLOR = '#af3400ff';
// export const THEME_PRIMARY_COLOR = '#af25d1ff';

export const WORK_SETUP = ['Remote', 'Hybrid', 'On-Site'];
export const JOB_ARRANGEMENTS = [
  'Full time',
  'Part time',
  'Contract',
  'Freelance',
];
export const SALARY_FREQUENCY = [
  'Yearly',
  'Monthly',
  'Weekly',
  'Daily',
  'Hourly',
  'Fixed',
];

export const getStatus = (status) => {
  switch (status) {
    case 'pending':
      return { label: 'Pending', color: 'warning' };
    case 'confirmed':
      return { label: 'Application accepted', color: 'info' };
    case 'reviewed':
      return { label: 'Under Review', color: 'info' };
    case 'interview':
      return { label: 'Interview', color: 'primary' };
    case 'assessment':
      return { label: 'Assessment', color: 'primary' };
    case 'shortlisted':
      return { label: 'Shortlisted', color: 'success' };
    case 'offered':
      return { label: 'Offered', color: 'success' };
    case 'dismissed':
      return { label: 'Rejected', color: 'error' };
    default:
      return { label: 'Under Review', color: 'info' };
  }
};
