'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Typography,
  Stack,
  Button,
  Badge,
  Box,
  Chip,
  Dialog as MuiDialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  MenuItem,
  TextField,
  Autocomplete,
  CircularProgress,
  Skeleton,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Close as CloseIcon,
  People,
  Edit as EditIcon,
  DoneAllOutlined,
} from '@mui/icons-material';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { useRouter, useParams } from 'next/navigation';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import Header from '@/components/Header';
import CandidateListDialog from '@/components/recruiter/pipeline/CandidateListDialog';
import CandidateCard from '@/components/recruiter/pipeline/CandidateCard';
import CandidateDetails from '@/components/recruiter/pipeline/CandidateDetails';
import NotesDialog from '@/components/recruiter/pipeline/NotesDialog';
import LogsDialog from '@/components/recruiter/pipeline/LogsDialog';
import ScheduleDialog from '@/components/recruiter/pipeline/ScheduleDialog';
import AddLabelDialog from '@/components/recruiter/pipeline/AddLabelDialog';
import ChangeStatusDialog from '@/components/recruiter/pipeline/ChangeStatusDialog';
import ManageGroupsDialog from '@/components/recruiter/pipeline/ManageGroupsDialog';
import LabelSelect from '@/components/recruiter/pipeline/LabelSelect';
import Dialog from '@/components/Dialog';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import { format } from 'date-fns';

// Mock data
const MOCK_PIPELINE = {
  id: '1',
  jobTitle: 'Senior Full Stack Developer',
  startDate: '2024-01-15T00:00:00Z',
  endDate: '2024-06-15T00:00:00Z',
  status: 'active', // 'active' or 'completed'
};

const MOCK_CANDIDATES = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    dob: '1990-05-15',
    country: 'United States',
    nationality: 'American',
    jobTitle: 'Senior Software Engineer',
    about:
      'Experienced full-stack developer with 8 years of experience in building scalable web applications.',
    resume: { name: 'john_doe_resume.pdf', url: '#' },
    appliedDate: '2024-01-20T10:30:00Z',
    status: 'accepted',
    labels: [
      { id: '1', name: 'React' },
      { id: '2', name: 'Node.js' },
      { id: '3', name: 'Senior' },
    ],
    skills: [
      {
        name: 'React',
        frameworks: [{ name: 'React' }],
        assessments: [{ score: 8 }, { score: 9 }],
      },
      {
        name: 'Node.js',
        frameworks: [{ name: 'Node.js' }],
        assessments: [{ score: 7 }, { score: 8 }],
      },
      {
        name: 'TypeScript',
        frameworks: [{ name: 'TypeScript' }],
        assessments: [{ score: 9 }],
      },
      {
        name: 'PostgreSQL',
        frameworks: [{ name: 'PostgreSQL' }],
        assessments: [{ score: 6 }],
      },
    ],
    experiences: [
      {
        company: 'Tech Corp',
        position: 'Senior Software Engineer',
        start_year: '2020',
        end_year: null,
        frameworks: [{ name: 'React' }, { name: 'Node.js' }, { name: 'AWS' }],
        description:
          'Leading a team of 5 developers in building enterprise-level applications. Implemented microservices architecture and improved system performance by 40%.',
      },
      {
        company: 'StartupXYZ',
        position: 'Full Stack Developer',
        start_year: '2017',
        end_year: '2020',
        frameworks: [
          { name: 'React' },
          { name: 'Express' },
          { name: 'MongoDB' },
        ],
        description:
          'Built and maintained multiple client-facing applications. Developed RESTful APIs and integrated third-party services.',
      },
      {
        company: 'Digital Agency',
        position: 'Junior Developer',
        start_year: '2015',
        end_year: '2017',
        frameworks: [
          { name: 'JavaScript' },
          { name: 'jQuery' },
          { name: 'PHP' },
        ],
        description:
          'Developed responsive websites and web applications for various clients.',
      },
    ],
    projects: [
      {
        name: 'E-commerce Platform',
        start_year: '2022',
        end_year: '2023',
        frameworks: [
          { name: 'Next.js' },
          { name: 'PostgreSQL' },
          { name: 'Stripe' },
        ],
        description:
          'Built a complete e-commerce platform with payment integration, inventory management, and admin dashboard.',
      },
      {
        name: 'Task Management App',
        start_year: '2021',
        end_year: '2022',
        frameworks: [{ name: 'React' }, { name: 'Firebase' }],
        description:
          'Created a real-time collaborative task management application with chat functionality.',
      },
    ],
    latestSchedule: {
      type: 'Interview',
      date: '2024-02-10T14:00:00Z',
    },
    latestNote: {
      content: 'Great technical skills, good communication.',
      date: '2024-02-05T09:00:00Z',
    },
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    dob: '1992-08-22',
    country: 'Canada',
    nationality: 'Canadian',
    jobTitle: 'Frontend Developer',
    about: 'Passionate about creating beautiful and intuitive user interfaces.',
    resume: { name: 'jane_smith_resume.pdf', url: '#' },
    appliedDate: '2024-01-22T15:45:00Z',
    status: 'screening',
    labels: [
      { id: '1', name: 'React' },
      { id: '4', name: 'UI/UX' },
    ],
    skills: [
      {
        name: 'React',
        frameworks: [{ name: 'React' }],
        assessments: [{ score: 9 }],
      },
      {
        name: 'CSS',
        frameworks: [{ name: 'CSS' }],
        assessments: [{ score: 8 }, { score: 9 }],
      },
      {
        name: 'Figma',
        frameworks: [{ name: 'Figma' }],
        assessments: [{ score: 7 }],
      },
    ],
    experiences: [
      {
        company: 'Design Studio',
        position: 'Frontend Developer',
        start_year: '2019',
        end_year: null,
        frameworks: [
          { name: 'React' },
          { name: 'Styled Components' },
          { name: 'Storybook' },
        ],
        description:
          'Creating responsive and accessible user interfaces. Collaborating with designers to implement pixel-perfect designs.',
      },
      {
        company: 'Web Agency',
        position: 'Junior Frontend Developer',
        start_year: '2017',
        end_year: '2019',
        frameworks: [{ name: 'HTML' }, { name: 'CSS' }, { name: 'JavaScript' }],
        description:
          'Developed landing pages and marketing websites for various clients.',
      },
    ],
    projects: [
      {
        name: 'Design System',
        start_year: '2022',
        end_year: null,
        frameworks: [
          { name: 'React' },
          { name: 'TypeScript' },
          { name: 'Storybook' },
        ],
        description:
          'Building and maintaining a comprehensive design system used across multiple products.',
      },
    ],
    latestSchedule: {
      type: 'Test Deadline',
      date: '2024-02-08T23:59:00Z',
    },
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike.johnson@example.com',
    dob: '1988-03-10',
    country: 'United Kingdom',
    nationality: 'British',
    jobTitle: 'Backend Engineer',
    about: 'Specialized in building robust and scalable backend systems.',
    resume: { name: 'mike_johnson_resume.pdf', url: '#' },
    appliedDate: '2024-01-18T08:20:00Z',
    status: 'screening',
    labels: [
      { id: '2', name: 'Node.js' },
      { id: '5', name: 'Database' },
    ],
    skills: [
      {
        name: 'Node.js',
        frameworks: [{ name: 'Node.js' }],
        assessments: [{ score: 8 }, { score: 9 }],
      },
      {
        name: 'PostgreSQL',
        frameworks: [{ name: 'PostgreSQL' }],
        assessments: [{ score: 7 }, { score: 8 }],
      },
      {
        name: 'Redis',
        frameworks: [{ name: 'Redis' }],
        assessments: [{ score: 6 }],
      },
    ],
    experiences: [
      {
        company: 'FinTech Company',
        position: 'Backend Engineer',
        start_year: '2018',
        end_year: null,
        frameworks: [
          { name: 'Node.js' },
          { name: 'PostgreSQL' },
          { name: 'Redis' },
        ],
        description:
          'Building high-performance APIs for financial transactions. Ensuring data security and compliance.',
      },
    ],
    projects: [
      {
        name: 'Payment Gateway',
        start_year: '2020',
        end_year: '2021',
        frameworks: [{ name: 'Node.js' }, { name: 'MySQL' }],
        description:
          'Developed a secure payment gateway handling thousands of transactions per day.',
      },
    ],
  },
  {
    id: '4',
    name: 'Sarah Williams',
    email: 'sarah.williams@example.com',
    dob: '1995-11-30',
    country: 'Australia',
    nationality: 'Australian',
    jobTitle: 'Full Stack Developer',
    about:
      'Young and enthusiastic developer with a passion for learning new technologies.',
    resume: { name: 'sarah_williams_resume.pdf', url: '#' },
    appliedDate: '2024-01-25T11:10:00Z',
    status: 'shortlisted',
    labels: [
      { id: '1', name: 'React' },
      { id: '2', name: 'Node.js' },
    ],
    skills: [
      {
        name: 'React',
        frameworks: [{ name: 'React' }],
        assessments: [{ score: 7 }],
      },
      {
        name: 'Node.js',
        frameworks: [{ name: 'Node.js' }],
        assessments: [{ score: 6 }],
      },
      {
        name: 'MongoDB',
        frameworks: [{ name: 'MongoDB' }],
        assessments: [{ score: 5 }],
      },
    ],
    experiences: [
      {
        company: 'Tech Startup',
        position: 'Full Stack Developer',
        start_year: '2021',
        end_year: null,
        frameworks: [
          { name: 'React' },
          { name: 'Node.js' },
          { name: 'MongoDB' },
        ],
        description:
          'Building features for a SaaS product. Working on both frontend and backend development.',
      },
      {
        company: 'Internship at Web Company',
        position: 'Developer Intern',
        start_year: '2020',
        end_year: '2021',
        frameworks: [{ name: 'JavaScript' }, { name: 'React' }],
        description:
          'Learned web development fundamentals and contributed to various projects.',
      },
    ],
    projects: [
      {
        name: 'Social Media App',
        start_year: '2023',
        end_year: null,
        frameworks: [{ name: 'React Native' }, { name: 'Firebase' }],
        description:
          'Developing a mobile social media application with real-time features.',
      },
    ],
    latestNote: {
      content:
        'Strong potential, needs more experience with large-scale systems.',
      date: '2024-02-06T16:30:00Z',
    },
  },
  {
    id: '5',
    name: 'David Brown',
    email: 'david.brown@example.com',
    dob: '1985-07-18',
    country: 'Germany',
    nationality: 'German',
    jobTitle: 'DevOps Engineer',
    about: 'Experienced in cloud infrastructure and CI/CD pipelines.',
    resume: { name: 'david_brown_resume.pdf', url: '#' },
    appliedDate: '2024-01-19T13:55:00Z',
    status: 'accepted',
    labels: [
      { id: '6', name: 'AWS' },
      { id: '7', name: 'Docker' },
    ],
    skills: [
      {
        name: 'AWS',
        frameworks: [{ name: 'AWS' }],
        assessments: [{ score: 8 }, { score: 9 }],
      },
      {
        name: 'Docker',
        frameworks: [{ name: 'Docker' }],
        assessments: [{ score: 9 }],
      },
      {
        name: 'Kubernetes',
        frameworks: [{ name: 'Kubernetes' }],
        assessments: [{ score: 7 }, { score: 8 }],
      },
      {
        name: 'Terraform',
        frameworks: [{ name: 'Terraform' }],
        assessments: [{ score: 6 }],
      },
    ],
    experiences: [
      {
        company: 'Cloud Services Inc',
        position: 'Senior DevOps Engineer',
        start_year: '2019',
        end_year: null,
        frameworks: [
          { name: 'AWS' },
          { name: 'Docker' },
          { name: 'Kubernetes' },
        ],
        description:
          'Managing cloud infrastructure for enterprise clients. Implementing automated deployment pipelines and monitoring solutions.',
      },
      {
        company: 'IT Consulting',
        position: 'DevOps Engineer',
        start_year: '2016',
        end_year: '2019',
        frameworks: [{ name: 'AWS' }, { name: 'Jenkins' }, { name: 'Ansible' }],
        description:
          'Automated infrastructure provisioning and application deployment for various clients.',
      },
    ],
    projects: [
      {
        name: 'Infrastructure as Code',
        start_year: '2021',
        end_year: '2022',
        frameworks: [{ name: 'Terraform' }, { name: 'AWS' }],
        description:
          'Developed reusable Terraform modules for provisioning cloud infrastructure.',
      },
    ],
  },
  {
    id: '6',
    name: 'Emily Davis',
    email: 'emily.davis@example.com',
    dob: '1993-09-25',
    country: 'France',
    nationality: 'French',
    jobTitle: 'QA Engineer',
    about: 'Detail-oriented QA engineer with expertise in automated testing.',
    resume: { name: 'emily_davis_resume.pdf', url: '#' },
    appliedDate: '2024-01-21T09:40:00Z',
    status: 'shortlisted',
    labels: [
      { id: '8', name: 'Testing' },
      { id: '9', name: 'Automation' },
    ],
    skills: [
      {
        name: 'Selenium',
        frameworks: [{ name: 'Selenium' }],
        assessments: [{ score: 8 }],
      },
      {
        name: 'Jest',
        frameworks: [{ name: 'Jest' }],
        assessments: [{ score: 7 }],
      },
      {
        name: 'Cypress',
        frameworks: [{ name: 'Cypress' }],
        assessments: [{ score: 9 }],
      },
    ],
    experiences: [
      {
        company: 'Software Company',
        position: 'QA Engineer',
        start_year: '2018',
        end_year: null,
        frameworks: [
          { name: 'Selenium' },
          { name: 'Jest' },
          { name: 'Cypress' },
        ],
        description:
          'Developing and maintaining automated test suites. Ensuring product quality through comprehensive testing.',
      },
      {
        company: 'Tech Startup',
        position: 'Junior QA',
        start_year: '2016',
        end_year: '2018',
        frameworks: [{ name: 'Manual Testing' }, { name: 'Selenium' }],
        description:
          'Performed manual and automated testing for web applications.',
      },
    ],
    projects: [
      {
        name: 'Test Automation Framework',
        start_year: '2020',
        end_year: '2021',
        frameworks: [{ name: 'Cypress' }, { name: 'TypeScript' }],
        description:
          'Built a comprehensive test automation framework used across multiple projects.',
      },
    ],
    latestSchedule: {
      type: 'Interview',
      date: '2024-02-12T10:00:00Z',
    },
    latestNote: {
      content: 'Very thorough in testing approach, good attention to detail.',
      date: '2024-02-07T14:20:00Z',
    },
  },
];

const MOCK_NOTES = [
  {
    id: '1',
    content: 'Initial screening completed. Strong technical background.',
    date: '2024-02-01T10:00:00Z',
    author: 'John Recruiter',
  },
  {
    id: '2',
    content: 'Follow-up call scheduled for next week.',
    date: '2024-02-03T15:30:00Z',
    author: 'Sarah HR',
    file: { name: 'interview_notes.pdf' },
  },
];

const MOCK_LOGS = [
  {
    description: 'Candidate applied to the job',
    date: '2024-01-20T10:30:00Z',
    owner: 'System',
  },
  {
    description: 'Recruiter accepted candidate',
    date: '2024-01-21T14:15:00Z',
    owner: 'John Recruiter',
  },
  {
    description: 'Recruiter sent test assessment',
    date: '2024-01-22T09:00:00Z',
    owner: 'John Recruiter',
  },
  {
    description: 'Recruiter set test deadline',
    date: '2024-01-22T09:05:00Z',
    owner: 'John Recruiter',
  },
  {
    description: 'Candidate submitted test',
    date: '2024-01-25T16:45:00Z',
    owner: 'System',
  },
  {
    description: 'Recruiter set interview schedule',
    date: '2024-02-01T11:30:00Z',
    owner: 'Sarah HR',
  },
  {
    description: 'Candidate accepted interview schedule',
    date: '2024-02-01T13:20:00Z',
    owner: 'System',
  },
  {
    description: 'Recruiter shortlisted candidate',
    date: '2024-02-05T10:00:00Z',
    owner: 'John Recruiter',
  },
];

const MOCK_ASSESSMENTS = [
  { id: '1', title: 'JavaScript Fundamentals' },
  { id: '2', title: 'React Advanced Concepts' },
  { id: '3', title: 'Node.js Backend Development' },
  { id: '4', title: 'System Design' },
];

const MOCK_ACTIVE_SCHEDULE = {
  type: 'interview',
  startDate: '2024-02-10T14:00:00Z',
  endDate: '2024-02-10T15:00:00Z',
};

const MOCK_PAST_SCHEDULES = [
  {
    type: 'assessment',
    startDate: '2024-01-22T09:00:00Z',
    endDate: '2024-01-25T23:59:00Z',
    assessment: { title: 'JavaScript Fundamentals' },
  },
  {
    type: 'interview',
    startDate: '2024-01-28T10:00:00Z',
    endDate: '2024-01-28T11:00:00Z',
  },
  {
    type: 'interview',
    startDate: '2024-01-15T14:00:00Z',
    endDate: '2024-01-15T15:00:00Z',
  },
  {
    type: 'assessment',
    startDate: '2024-01-10T00:00:00Z',
    endDate: '2024-01-12T23:59:00Z',
    assessment: { title: 'React Advanced Concepts' },
  },
];

const MOCK_AVAILABLE_GROUPS = [
  {
    id: '1',
    name: 'Senior Developers',
    description: 'Experienced developers with 5+ years',
    memberCount: 12,
  },
  {
    id: '2',
    name: 'Frontend Specialists',
    description: 'UI/UX focused developers',
    memberCount: 8,
  },
  {
    id: '3',
    name: 'Backend Team',
    description: 'Server-side development experts',
    memberCount: 10,
  },
  {
    id: '4',
    name: 'Top Performers',
    description: 'High-performing candidates',
    memberCount: 5,
  },
  {
    id: '5',
    name: 'React Experts',
    description: 'Specialists in React and its ecosystem',
    memberCount: 15,
  },
  {
    id: '6',
    name: 'Node.js Developers',
    description: 'Backend JavaScript experts',
    memberCount: 11,
  },
  {
    id: '7',
    name: 'Full Stack Engineers',
    description: 'Both frontend and backend skills',
    memberCount: 20,
  },
  {
    id: '8',
    name: 'DevOps Team',
    description: 'Infrastructure and deployment specialists',
    memberCount: 7,
  },
  {
    id: '9',
    name: 'Cloud Architects',
    description: 'AWS, Azure, GCP experts',
    memberCount: 6,
  },
  {
    id: '10',
    name: 'Mobile Developers',
    description: 'iOS and Android app developers',
    memberCount: 9,
  },
  {
    id: '11',
    name: 'Data Scientists',
    description: 'ML and AI specialists',
    memberCount: 8,
  },
  {
    id: '12',
    name: 'QA Engineers',
    description: 'Testing and quality assurance',
    memberCount: 10,
  },
  {
    id: '13',
    name: 'Tech Leads',
    description: 'Team leadership experience',
    memberCount: 5,
  },
  {
    id: '14',
    name: 'Junior Developers',
    description: '0-2 years experience',
    memberCount: 25,
  },
  {
    id: '15',
    name: 'Mid-Level Developers',
    description: '2-5 years experience',
    memberCount: 18,
  },
  {
    id: '16',
    name: 'Python Developers',
    description: 'Python programming experts',
    memberCount: 14,
  },
  {
    id: '17',
    name: 'Java Developers',
    description: 'Java and Spring framework',
    memberCount: 13,
  },
  {
    id: '18',
    name: 'C# Developers',
    description: '.NET and C# specialists',
    memberCount: 9,
  },
  {
    id: '19',
    name: 'PHP Developers',
    description: 'PHP and Laravel experts',
    memberCount: 7,
  },
  {
    id: '20',
    name: 'Ruby Developers',
    description: 'Ruby on Rails specialists',
    memberCount: 5,
  },
  {
    id: '21',
    name: 'Go Developers',
    description: 'Golang programming experts',
    memberCount: 6,
  },
  {
    id: '22',
    name: 'Rust Developers',
    description: 'Systems programming with Rust',
    memberCount: 4,
  },
  {
    id: '23',
    name: 'Database Experts',
    description: 'SQL and NoSQL specialists',
    memberCount: 11,
  },
  {
    id: '24',
    name: 'UI/UX Designers',
    description: 'Design and user experience',
    memberCount: 8,
  },
  {
    id: '25',
    name: 'Product Managers',
    description: 'Product development and strategy',
    memberCount: 6,
  },
  {
    id: '26',
    name: 'Security Specialists',
    description: 'Cybersecurity and penetration testing',
    memberCount: 5,
  },
  {
    id: '27',
    name: 'Blockchain Developers',
    description: 'Web3 and blockchain tech',
    memberCount: 4,
  },
  {
    id: '28',
    name: 'Game Developers',
    description: 'Unity and Unreal Engine',
    memberCount: 7,
  },
  {
    id: '29',
    name: 'Machine Learning Engineers',
    description: 'Deep learning and neural networks',
    memberCount: 9,
  },
  {
    id: '30',
    name: 'System Administrators',
    description: 'Server and network management',
    memberCount: 8,
  },
  {
    id: '31',
    name: 'Technical Writers',
    description: 'Documentation specialists',
    memberCount: 5,
  },
  {
    id: '32',
    name: 'Scrum Masters',
    description: 'Agile project management',
    memberCount: 6,
  },
  {
    id: '33',
    name: 'Business Analysts',
    description: 'Requirements and analysis',
    memberCount: 7,
  },
  {
    id: '34',
    name: 'API Developers',
    description: 'RESTful and GraphQL APIs',
    memberCount: 12,
  },
  {
    id: '35',
    name: 'Microservices Architects',
    description: 'Distributed systems design',
    memberCount: 8,
  },
  {
    id: '36',
    name: 'Flutter Developers',
    description: 'Cross-platform mobile apps',
    memberCount: 6,
  },
  {
    id: '37',
    name: 'React Native Developers',
    description: 'Mobile apps with React Native',
    memberCount: 9,
  },
  {
    id: '38',
    name: 'Angular Developers',
    description: 'Angular framework specialists',
    memberCount: 10,
  },
  {
    id: '39',
    name: 'Vue.js Developers',
    description: 'Vue.js framework experts',
    memberCount: 8,
  },
  {
    id: '40',
    name: 'TypeScript Developers',
    description: 'Strongly-typed JavaScript',
    memberCount: 15,
  },
  {
    id: '41',
    name: 'GraphQL Developers',
    description: 'GraphQL API specialists',
    memberCount: 7,
  },
  {
    id: '42',
    name: 'Docker Experts',
    description: 'Containerization specialists',
    memberCount: 11,
  },
  {
    id: '43',
    name: 'Kubernetes Engineers',
    description: 'Container orchestration',
    memberCount: 9,
  },
  {
    id: '44',
    name: 'CI/CD Specialists',
    description: 'Continuous integration experts',
    memberCount: 8,
  },
  {
    id: '45',
    name: 'Terraform Developers',
    description: 'Infrastructure as code',
    memberCount: 6,
  },
  {
    id: '46',
    name: 'Serverless Developers',
    description: 'AWS Lambda and serverless',
    memberCount: 7,
  },
  {
    id: '47',
    name: 'E-commerce Developers',
    description: 'Online store development',
    memberCount: 10,
  },
  {
    id: '48',
    name: 'CRM Developers',
    description: 'Salesforce and CRM systems',
    memberCount: 5,
  },
  {
    id: '49',
    name: 'ERP Developers',
    description: 'Enterprise resource planning',
    memberCount: 6,
  },
  {
    id: '50',
    name: 'Fintech Developers',
    description: 'Financial technology experts',
    memberCount: 8,
  },
  {
    id: '51',
    name: 'Healthcare Tech',
    description: 'Medical software developers',
    memberCount: 7,
  },
  {
    id: '52',
    name: 'EdTech Developers',
    description: 'Education technology',
    memberCount: 6,
  },
  {
    id: '53',
    name: 'IoT Developers',
    description: 'Internet of Things specialists',
    memberCount: 5,
  },
  {
    id: '54',
    name: 'AR/VR Developers',
    description: 'Augmented and virtual reality',
    memberCount: 4,
  },
  {
    id: '55',
    name: 'Chatbot Developers',
    description: 'Conversational AI',
    memberCount: 6,
  },
  {
    id: '56',
    name: 'Video Streaming Developers',
    description: 'Live streaming and video',
    memberCount: 5,
  },
  {
    id: '57',
    name: 'Real-time Systems',
    description: 'WebSocket and real-time apps',
    memberCount: 8,
  },
  {
    id: '58',
    name: 'Search Engineers',
    description: 'Elasticsearch and search',
    memberCount: 6,
  },
  {
    id: '59',
    name: 'Big Data Engineers',
    description: 'Hadoop and Spark specialists',
    memberCount: 7,
  },
  {
    id: '60',
    name: 'ETL Developers',
    description: 'Data pipeline specialists',
    memberCount: 6,
  },
  {
    id: '61',
    name: 'WordPress Developers',
    description: 'WordPress theme and plugin dev',
    memberCount: 9,
  },
  {
    id: '62',
    name: 'Shopify Developers',
    description: 'Shopify store customization',
    memberCount: 7,
  },
  {
    id: '63',
    name: 'Magento Developers',
    description: 'Magento e-commerce platform',
    memberCount: 5,
  },
  {
    id: '64',
    name: 'SAP Developers',
    description: 'SAP ERP systems',
    memberCount: 4,
  },
  {
    id: '65',
    name: 'Oracle Developers',
    description: 'Oracle database and apps',
    memberCount: 6,
  },
  {
    id: '66',
    name: 'Power BI Developers',
    description: 'Business intelligence reports',
    memberCount: 7,
  },
  {
    id: '67',
    name: 'Tableau Developers',
    description: 'Data visualization experts',
    memberCount: 5,
  },
  {
    id: '68',
    name: 'JIRA Administrators',
    description: 'Atlassian tools management',
    memberCount: 4,
  },
  {
    id: '69',
    name: 'SharePoint Developers',
    description: 'Microsoft SharePoint',
    memberCount: 6,
  },
  {
    id: '70',
    name: 'Salesforce Developers',
    description: 'Salesforce platform customization',
    memberCount: 8,
  },
  {
    id: '71',
    name: 'AWS Certified',
    description: 'AWS certification holders',
    memberCount: 12,
  },
  {
    id: '72',
    name: 'Azure Certified',
    description: 'Microsoft Azure certified',
    memberCount: 10,
  },
  {
    id: '73',
    name: 'GCP Certified',
    description: 'Google Cloud Platform certified',
    memberCount: 8,
  },
  {
    id: '74',
    name: 'Remote Workers',
    description: 'Experienced remote professionals',
    memberCount: 30,
  },
  {
    id: '75',
    name: 'Contract Workers',
    description: 'Available for contract work',
    memberCount: 20,
  },
  {
    id: '76',
    name: 'Full-time Only',
    description: 'Seeking full-time positions',
    memberCount: 35,
  },
  {
    id: '77',
    name: 'Part-time Available',
    description: 'Open to part-time work',
    memberCount: 15,
  },
  {
    id: '78',
    name: 'Startup Experience',
    description: 'Worked in startup environments',
    memberCount: 18,
  },
  {
    id: '79',
    name: 'Enterprise Experience',
    description: 'Large company background',
    memberCount: 22,
  },
  {
    id: '80',
    name: 'Agency Experience',
    description: 'Agency or consultancy work',
    memberCount: 16,
  },
  {
    id: '81',
    name: 'Open Source Contributors',
    description: 'Active in open source',
    memberCount: 14,
  },
  {
    id: '82',
    name: 'Tech Speakers',
    description: 'Conference and meetup speakers',
    memberCount: 7,
  },
  {
    id: '83',
    name: 'Tech Bloggers',
    description: 'Active technical writers',
    memberCount: 9,
  },
  {
    id: '84',
    name: 'GitHub Stars',
    description: 'Popular GitHub repositories',
    memberCount: 6,
  },
  {
    id: '85',
    name: 'Competition Winners',
    description: 'Hackathon and coding competition',
    memberCount: 5,
  },
  {
    id: '86',
    name: 'Bootcamp Graduates',
    description: 'Coding bootcamp alumni',
    memberCount: 12,
  },
  {
    id: '87',
    name: 'CS Degree Holders',
    description: 'Computer Science degrees',
    memberCount: 28,
  },
  {
    id: '88',
    name: 'Self-taught Developers',
    description: 'Self-educated programmers',
    memberCount: 15,
  },
  {
    id: '89',
    name: 'Multilingual',
    description: 'Fluent in multiple languages',
    memberCount: 10,
  },
  {
    id: '90',
    name: 'US-based',
    description: 'Located in United States',
    memberCount: 25,
  },
  {
    id: '91',
    name: 'Europe-based',
    description: 'Located in Europe',
    memberCount: 20,
  },
  {
    id: '92',
    name: 'Asia-based',
    description: 'Located in Asia',
    memberCount: 18,
  },
  {
    id: '93',
    name: 'Latin America',
    description: 'Located in Latin America',
    memberCount: 12,
  },
  {
    id: '94',
    name: 'Available Immediately',
    description: 'Can start right away',
    memberCount: 15,
  },
  {
    id: '95',
    name: '2 Weeks Notice',
    description: 'Two weeks notice period',
    memberCount: 20,
  },
  {
    id: '96',
    name: '1 Month Notice',
    description: 'One month notice period',
    memberCount: 18,
  },
  {
    id: '97',
    name: 'High Salary Range',
    description: '$150k+ expected salary',
    memberCount: 10,
  },
  {
    id: '98',
    name: 'Mid Salary Range',
    description: '$80k-$150k expected salary',
    memberCount: 25,
  },
  {
    id: '99',
    name: 'Entry Salary Range',
    description: '$40k-$80k expected salary',
    memberCount: 22,
  },
  {
    id: '100',
    name: 'Equity Interested',
    description: 'Interested in equity compensation',
    memberCount: 12,
  },
];

const MOCK_CANDIDATE_GROUPS = [
  {
    id: '1',
    name: 'Senior Developers',
    description: 'Experienced developers with 5+ years',
    memberCount: 12,
  },
  {
    id: '4',
    name: 'Top Performers',
    description: 'High-performing candidates',
    memberCount: 5,
  },
];

export default function OpeningPipelinePage() {
  const router = useRouter();
  const params = useParams();
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [dialogType, setDialogType] = useState(null);
  const [pipelineDates, setPipelineDates] = useState({
    startDate: null,
    endDate: null,
  });

  const {
    session: { createCheckSession },
  } = useGlobalProvider();

  const {
    opening: {
      openingDetails: { data: openingDetails, query: openingDetailsQuery },
      setSelectedOpening,
      setIsReady,
    },
    openingPipeline: {
      data: pipeline,
      query: pipelineQuery,
      setIsInPipeline,
      candidates: {
        data: candidates = [],
        query: candidatesQuery,
        filters: filterCandidates,
        setFilters: setFilterCandidates,
      },
    },
  } = useRecruiterProvider();

  const handleBack = useCallback(() => {
    router.replace('/recruiter');
  }, [router]);

  const handleMenuOpen = useCallback((candidate) => {
    setSelectedCandidate(candidate);
  }, []);

  const openDialog = useCallback((type) => {
    setDialogType(type);
  }, []);

  const closeDialog = useCallback(() => {
    setDialogType(null);
    setTimeout(() => setSelectedCandidate(null), 200);
  }, []);

  const handleEditPipelineDates = () => {
    setPipelineDates({
      startDate: new Date(MOCK_PIPELINE.startDate),
      endDate: new Date(MOCK_PIPELINE.endDate),
    });
    setDialogType('pipeline-dates');
  };

  const handleSavePipelineDates = () => {
    console.log('Save pipeline dates:', pipelineDates);
    setDialogType(null);
  };

  const acceptedCandidates = MOCK_CANDIDATES.filter(
    (c) => c.status === 'accepted'
  );
  const screeningCandidates = MOCK_CANDIDATES.filter(
    (c) => c.status === 'screening'
  );
  const shortlistedCandidates = MOCK_CANDIDATES.filter(
    (c) => c.status === 'shortlisted'
  );

  useEffect(() => {
    setIsReady(true);
    setIsInPipeline(true);
    return () => {
      setIsReady(false);
      setIsInPipeline(false);
    };
  }, [setIsReady, setIsInPipeline]);

  useEffect(() => {
    if (params.id) {
      setSelectedOpening(params.id);
    }

    return () => {
      setSelectedOpening(null);
    };
  }, [params.id, setSelectedOpening]);

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'recruiter',
      header: {
        title: 'Welcome Back!',
        content: 'Please sign in to continue managing the pipeline.',
      },
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  useEffect(() => {
    const qs = new URLSearchParams(window.location.search);
    const candidateId = qs.get('candidateId');
    const scheduleId = qs.get('scheduleId');
    if (candidateId && scheduleId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedCandidate(
        MOCK_CANDIDATES.find((c) => c.id === candidateId) || null
      );
      setTimeout(() => {
        openDialog('schedule');
      }, 500);
    }
  }, [openDialog]);

  // Show loading state while fetching opening details
  // if (
  //   !(openingDetails && pipelineQuery) ||
  //   openingDetailsQuery.status === 'pending' ||
  //   pipelineQuery.status === 'pending'
  // ) {
  //   return (
  //     <Container maxWidth='xl' sx={{ pb: 4 }}>
  //       <Header logoHref='/recruiter' onBack={handleBack} />
  //       <Box
  //         sx={{
  //           display: 'flex',
  //           justifyContent: 'center',
  //           alignItems: 'center',
  //           minHeight: '400px',
  //         }}
  //       >
  //         <CircularProgress />
  //       </Box>
  //     </Container>
  //   );
  // }

  // Show error state if failed to load opening details
  if (openingDetailsQuery.error || pipelineQuery.error) {
    return (
      <Container maxWidth='xl' sx={{ pb: 4 }}>
        <Header logoHref='/recruiter' onBack={handleBack} />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '400px',
          }}
        >
          <Typography color='error'>
            Failed to load opening pipeline. Please try again.
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <>
      <Container maxWidth='xl' sx={{ pb: 4 }}>
        <Header logoHref='/recruiter' onBack={handleBack} />

        {/* Page Title */}
        {openingDetailsQuery.status === 'pending' ? (
          <Skeleton
            variant='text'
            width={300}
            height={40}
            sx={{ mt: 3, mb: 1 }}
          />
        ) : (
          <Typography
            variant='h5'
            fontWeight='600'
            sx={{ fontSize: '1.5rem', mt: 3, mb: 1 }}
          >
            {openingDetails?.title ?? 'Untitled'}
          </Typography>
        )}

        {/* Pipeline Info */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          justifyContent='space-between'
          alignItems='flex-start'
          sx={{ mb: 3 }}
        >
          <Stack direction='row' spacing={2} alignItems='center'>
            <Stack direction='row' spacing={1} alignItems='center'>
              {pipelineQuery.status === 'pending' ? (
                <Skeleton variant='text' width={150} height={30} />
              ) : (
                <>
                  <Typography variant='body2' color='text.secondary'>
                    Start:{' '}
                    {format(new Date(pipeline.start_date), 'MMMM dd, yyyy')}
                    {pipeline.end_date
                      ? ` - End: ${format(
                          new Date(pipeline.end_date),
                          'MMMM dd, yyyy'
                        )}`
                      : ''}
                  </Typography>
                  <IconButton
                    size='small'
                    onClick={handleEditPipelineDates}
                    sx={{ color: 'text.secondary' }}
                  >
                    <EditIcon fontSize='small' />
                  </IconButton>
                </>
              )}
            </Stack>
            {pipelineQuery.status === 'pending' ? (
              <Skeleton variant='text' width={100} height={30} />
            ) : (
              <Chip
                label={!pipeline.finished_at ? 'Active' : 'Completed'}
                color={!pipeline.finished_at ? 'success' : 'default'}
                size='small'
              />
            )}
          </Stack>
          <Stack direction='column' spacing={1} alignItems='flex-end'>
            <Badge
              badgeContent={
                candidatesQuery.status === 'pending' ? (
                  <CircularProgress size={10} color='white' />
                ) : (
                  candidates.length
                )
              }
              color='error'
            >
              <Button
                variant='outlined'
                onClick={() => setDialogType('candidate-list')}
                sx={{ textTransform: 'none' }}
                startIcon={<People />}
              >
                Candidates
              </Button>
            </Badge>
            <Button
              variant='contained'
              disabled={
                pipelineQuery.status === 'pending' || pipeline.finished_at
              }
              startIcon={
                pipelineQuery.status === 'pending' ? (
                  <CircularProgress size={20} />
                ) : (
                  <DoneAllOutlined />
                )
              }
              sx={{ textTransform: 'none' }}
              onClick={() => setDialogType('finish-pipeline')}
            >
              Finish Pipeline
            </Button>
          </Stack>
        </Stack>

        {/* Filter */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ mb: 3 }}
        >
          <Box sx={{ minWidth: 250, maxWidth: 300 }}>
            <LabelSelect
              pipelineId={pipeline?.id}
              isLoading={pipelineQuery.status === 'pending'}
              value={filterCandidates.labels}
              onChange={(_, v) => setFilterCandidates({ labels: v })}
              placeholder='Filter by labels'
              textFieldProps={{
                size: 'small',
              }}
            />
          </Box>
          <Box sx={{ minWidth: 250, maxWidth: 300 }}>
            <Autocomplete
              multiple
              limitTags={3}
              options={[]}
              getOptionLabel={(option) => option.name}
              value={filterCandidates.groups}
              disableClearable
              onChange={(_, newValue) =>
                setFilterCandidates({ groups: newValue })
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder='Filter by groups'
                  size='small'
                />
              )}
              ChipProps={{ color: 'primary' }}
            />
          </Box>
        </Stack>

        {/* Pipeline Bars */}
        <Box
          sx={{
            //   display: 'grid',
            //   gridTemplateColumns: 'repeat(3, 1fr)',
            gap: { xs: 2, sm: 0 },
            display: 'flex',
            justifyContent: 'space-between',
            height: '100vh',
            overflowX: 'auto',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              bgcolor: 'divider',
              borderRadius: 2,
              overflow: 'hidden',
              border: '1px solid',
              borderColor: 'divider',
              minWidth: { xs: '420px', sm: '33%' },
              maxWidth: { xs: '420px', sm: '33%' },
            }}
          >
            <Box
              sx={{
                bgcolor: 'warning.light',
                color: 'white',
                px: 2,
                py: 1.5,
                textAlign: 'center',
              }}
            >
              <Typography variant='subtitle1' fontWeight={600}>
                Accepted{' '}
                {candidatesQuery.status === 'pending' ? (
                  <CircularProgress size={12} color='white' sx={{ ml: 1 }} />
                ) : (
                  `(${acceptedCandidates.length})`
                )}
              </Typography>
            </Box>
            <Box
              sx={{
                flex: 1,
                overflowY: 'auto',
                p: 2,
              }}
            >
              {acceptedCandidates.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  onMenuOpen={handleMenuOpen}
                  onDetails={() => openDialog('details')}
                  onNotes={() => openDialog('notes')}
                  onLogs={() => openDialog('logs')}
                  onSchedule={() => openDialog('schedule')}
                  onChangeStatus={() => openDialog('changeStatus')}
                  onGroup={() => openDialog('group')}
                  onRemove={() => openDialog('remove')}
                  onAddLabel={() => openDialog('addLabel')}
                />
              ))}
            </Box>
          </Box>

          {/* Screening Bar */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              bgcolor: 'divider',
              borderRadius: 2,
              overflow: 'hidden',
              border: '1px solid',
              borderColor: 'divider',
              minWidth: { xs: '420px', sm: '33%' },
              maxWidth: { xs: '420px', sm: '33%' },
            }}
          >
            <Box
              sx={{
                bgcolor: 'info.light',
                color: 'white',
                px: 2,
                py: 1.5,
                textAlign: 'center',
              }}
            >
              <Typography variant='subtitle1' fontWeight={600}>
                Potential{' '}
                {candidatesQuery.status === 'pending' ? (
                  <CircularProgress size={12} color='white' sx={{ ml: 1 }} />
                ) : (
                  `(${screeningCandidates.length})`
                )}
              </Typography>
            </Box>
            <Box
              sx={{
                flex: 1,
                overflowY: 'auto',
                p: 2,
              }}
            >
              {screeningCandidates.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  onMenuOpen={handleMenuOpen}
                  onDetails={() => openDialog('details')}
                  onNotes={() => openDialog('notes')}
                  onLogs={() => openDialog('logs')}
                  onSchedule={() => openDialog('schedule')}
                  onChangeStatus={() => openDialog('changeStatus')}
                  onGroup={() => openDialog('group')}
                  onRemove={() => openDialog('remove')}
                  onAddLabel={() => openDialog('addLabel')}
                />
              ))}
            </Box>
          </Box>

          {/* Shortlisted Bar */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              bgcolor: 'divider',
              borderRadius: 2,
              overflow: 'hidden',
              border: '1px solid',
              borderColor: 'divider',
              minWidth: { xs: '420px', sm: '33%' },
              maxWidth: { xs: '420px', sm: '33%' },
            }}
          >
            <Box
              sx={{
                bgcolor: 'success.light',
                color: 'white',
                px: 2,
                py: 1.5,
                textAlign: 'center',
              }}
            >
              <Typography variant='subtitle1' fontWeight={600}>
                Shortlisted{' '}
                {candidatesQuery.status === 'pending' ? (
                  <CircularProgress size={12} color='white' sx={{ ml: 1 }} />
                ) : (
                  `(${shortlistedCandidates.length})`
                )}
              </Typography>
            </Box>
            <Box
              sx={{
                flex: 1,
                overflowY: 'auto',
                p: 2,
              }}
            >
              {shortlistedCandidates.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  onMenuOpen={handleMenuOpen}
                  onDetails={() => openDialog('details')}
                  onNotes={() => openDialog('notes')}
                  onLogs={() => openDialog('logs')}
                  onSchedule={() => openDialog('schedule')}
                  onChangeStatus={() => openDialog('changeStatus')}
                  onGroup={() => openDialog('group')}
                  onRemove={() => openDialog('remove')}
                  onAddLabel={() => openDialog('addLabel')}
                />
              ))}
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Candidate List Dialog */}
      <CandidateListDialog
        open={dialogType === 'candidate-list'}
        onClose={closeDialog}
        candidates={MOCK_CANDIDATES}
        onAccept={(ids) => console.log('Accept:', ids)}
        onReject={(ids) => console.log('Reject:', ids)}
        onAddCandidates={() => console.log('Add candidates')}
      />

      {/* Candidate Details Dialog */}
      <Dialog
        id='candidate-details-dialog'
        open={dialogType === 'details'}
        onClose={closeDialog}
        maxWidth='md'
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2 },
        }}
      >
        <DialogTitle>
          <Stack
            direction='row'
            alignItems='center'
            justifyContent='space-between'
          >
            <Typography variant='h6'>Candidate Details</Typography>
          </Stack>
        </DialogTitle>
        <DialogContent dividers>
          {selectedCandidate && (
            <CandidateDetails candidate={selectedCandidate} />
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={closeDialog} sx={{ textTransform: 'none' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Notes Dialog */}
      <NotesDialog
        open={dialogType === 'notes'}
        onClose={closeDialog}
        candidate={selectedCandidate}
        notes={MOCK_NOTES}
      />

      {/* Logs Dialog */}
      <LogsDialog
        open={dialogType === 'logs'}
        onClose={closeDialog}
        candidate={selectedCandidate}
        logs={MOCK_LOGS}
      />

      {/* Schedule Dialog (Empty for now) */}
      <ScheduleDialog
        open={dialogType === 'schedule'}
        onClose={closeDialog}
        candidate={selectedCandidate}
        activeSchedule={MOCK_ACTIVE_SCHEDULE}
        pastSchedules={MOCK_PAST_SCHEDULES}
        assessments={MOCK_ASSESSMENTS}
        onSave={(data) => console.log('Save schedule:', data)}
        onFinish={(schedule) => console.log('Finish schedule:', schedule)}
      />

      {/* Add Label Dialog */}
      <AddLabelDialog
        open={dialogType === 'addLabel'}
        onClose={closeDialog}
        candidate={selectedCandidate}
        currentLabels={selectedCandidate?.labels || []}
      />

      {/* Change Status Dialog */}
      <ChangeStatusDialog
        open={dialogType === 'changeStatus'}
        onClose={closeDialog}
        candidate={selectedCandidate}
        onSubmit={(status) => console.log('Change status to:', status)}
      />

      {/* Manage Groups Dialog */}
      <ManageGroupsDialog
        open={dialogType === 'group'}
        onClose={closeDialog}
        candidate={selectedCandidate}
        currentGroups={MOCK_CANDIDATE_GROUPS}
        availableGroups={MOCK_AVAILABLE_GROUPS}
        onAddGroup={(groupId) => console.log('Add to group:', groupId)}
        onRemoveGroup={(groupId) => console.log('Remove from group:', groupId)}
        onLoadMore={() => console.log('Load more groups')}
        hasMore={false}
        isLoading={false}
        onSave={() => {
          console.log('Save group changes');
          closeDialog();
        }}
      />

      {/* Remove Confirmation Dialog */}
      <MuiDialog
        open={dialogType === 'remove'}
        onClose={closeDialog}
        maxWidth='xs'
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2 },
        }}
      >
        <DialogTitle>Confirm Remove</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to remove {selectedCandidate?.name || ''} from
            the pipeline?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={closeDialog} sx={{ textTransform: 'none' }}>
            Cancel
          </Button>
          <Button
            onClick={closeDialog}
            variant='contained'
            color='error'
            sx={{ textTransform: 'none' }}
          >
            Confirm
          </Button>
        </DialogActions>
      </MuiDialog>

      {/* Edit Pipeline Dates Dialog */}
      <MuiDialog
        open={dialogType === 'pipeline-dates'}
        onClose={() => setDialogType(null)}
        maxWidth='xs'
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2 },
        }}
      >
        <DialogTitle>
          <Stack
            direction='row'
            alignItems='center'
            justifyContent='space-between'
          >
            <Typography variant='h6'>Edit Opening Dates</Typography>
            <IconButton onClick={() => setDialogType(null)} size='small'>
              <CloseIcon />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <DateTimePicker
              label='Start Date'
              value={pipelineDates.startDate}
              onChange={(newValue) =>
                setPipelineDates({ ...pipelineDates, startDate: newValue })
              }
              slotProps={{
                textField: {
                  fullWidth: true,
                },
              }}
            />
            <DateTimePicker
              label='End Date'
              value={pipelineDates.endDate}
              onChange={(newValue) =>
                setPipelineDates({ ...pipelineDates, endDate: newValue })
              }
              slotProps={{
                textField: {
                  fullWidth: true,
                },
              }}
              minDateTime={pipelineDates.startDate || undefined}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            onClick={() => setDialogType(null)}
            sx={{ textTransform: 'none' }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSavePipelineDates}
            variant='contained'
            disabled={!pipelineDates.startDate || !pipelineDates.endDate}
            sx={{ textTransform: 'none' }}
          >
            Save
          </Button>
        </DialogActions>
      </MuiDialog>

      {/* Finish Confirmation Dialog */}
      <MuiDialog
        open={dialogType === 'finish-pipeline'}
        onClose={closeDialog}
        maxWidth='xs'
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2 },
        }}
      >
        <DialogTitle>Finish this Opening Pipeline?</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to finish this opening pipeline? This action
            cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={closeDialog} sx={{ textTransform: 'none' }}>
            Cancel
          </Button>
          <Button
            onClick={closeDialog}
            variant='contained'
            color='primary'
            sx={{ textTransform: 'none' }}
          >
            Confirm
          </Button>
        </DialogActions>
      </MuiDialog>
    </>
  );
}
