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
      return { label: 'Assessment', color: 'secondary' };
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

export const ASSESSMENT_LEVELS = ['Beginner', 'Intermediate', 'Advance'];

export const ASSESSMENT_DEFAULT_PREREQUISITES = `<h3><span style="color: rgba(0, 0, 0, 0.87); background-color: rgb(255, 255, 255);">1. Git Installation</span></h3><p><span style="color: rgba(0, 0, 0, 0.87); background-color: rgb(255, 255, 255);">Before you begin, ensure you have </span><strong style="color: rgba(0, 0, 0, 0.87); background-color: rgb(255, 255, 255);">Git</strong><span style="color: rgba(0, 0, 0, 0.87); background-color: rgb(255, 255, 255);"> installed on your system.</span></p><ol><li data-list="bullet"><span class="ql-ui" contenteditable="false"></span><a href="https://git-scm.com/install/linux" rel="noopener noreferrer" target="_blank" style="color: rgb(0, 102, 204); background-color: rgb(255, 255, 255);">Linux</a></li><li data-list="bullet"><span class="ql-ui" contenteditable="false"></span><a href="https://git-scm.com/install/windows" rel="noopener noreferrer" target="_blank" style="color: rgb(0, 102, 204); background-color: rgb(255, 255, 255);">Windows</a></li><li data-list="bullet"><span class="ql-ui" contenteditable="false"></span><a href="https://git-scm.com/install/mac" rel="noopener noreferrer" target="_blank" style="color: rgb(0, 102, 204); background-color: rgb(255, 255, 255);">macOS</a></li></ol><p><br></p><h3><span style="color: rgba(0, 0, 0, 0.87); background-color: rgb(255, 255, 255);">2. GitHub Account Setup</span></h3><p><span style="color: rgb(1, 67, 97); background-color: rgb(229, 246, 253);">You must have a </span><strong style="color: rgb(1, 67, 97); background-color: rgb(229, 246, 253);">GitHub account</strong><span style="color: rgb(1, 67, 97); background-color: rgb(229, 246, 253);"> registered with the same email address you used for this platform: {{candidate_email}}</span></p><ol><li data-list="bullet"><span class="ql-ui" contenteditable="false"></span><a href="https://github.com/signup" rel="noopener noreferrer" target="_blank" style="color: rgb(0, 102, 204); background-color: rgb(255, 255, 255);">Create GitHub Account</a></li><li data-list="bullet"><span class="ql-ui" contenteditable="false"></span><a href="https://docs.github.com/en/get-started/quickstart/hello-world" rel="noopener noreferrer" target="_blank" style="color: rgb(0, 102, 204);">Quickstart</a></li><li data-list="bullet"><span class="ql-ui" contenteditable="false"></span><a href="https://docs.github.com/en/get-started/quickstart/set-up-git" rel="noopener noreferrer" target="_blank" style="color: rgb(0, 102, 204);">Setup Git with GitHub</a></li></ol><p><br></p><h3><span style="color: rgba(0, 0, 0, 0.87); background-color: rgb(255, 255, 255);">3. Clone the Repository</span></h3><p><span style="color: rgba(0, 0, 0, 0.87); background-color: rgb(255, 255, 255);">Once you have Git installed and your GitHub account set up, you'll need to clone the assessment repository to your local machine.</span></p><p><strong style="color: rgba(0, 0, 0, 0.87); background-color: rgb(255, 255, 255);">Using HTTPS (Recommended for beginners):</strong></p><p>{{repository_https}}</p><p><strong style="color: rgba(0, 0, 0, 0.87); background-color: rgb(255, 255, 255);">Using SSH (Recommended for frequent users):</strong></p><p>{{repository_ssh}}</p><p><span class="ql-size-small" style="color: rgba(0, 0, 0, 0.6); background-color: rgb(255, 255, 255);">Note: SSH requires </span><a href="https://docs.github.com/en/authentication/connecting-to-github-with-ssh" rel="noopener noreferrer" target="_blank" class="ql-size-small" style="color: rgb(0, 102, 204); background-color: rgb(255, 255, 255);">SSH Key Setup</a></p>`;
