import { AttachMoney, Business, Help, Person, Work } from '@mui/icons-material';
import { APP_NAME } from './constants';

export const FAQ = [
  {
    id: 'general',
    title: 'General',
    icon: <Help />,
    questions: [
      {
        icon: <Business />,
        question: `What is ${APP_NAME}?`,
        answer: `${APP_NAME} is a comprehensive talent matching platform that connects skilled professionals with companies looking for talent. We serve both recruiters and job seekers, providing tools for job postings, applications, assessments, and talent management. <a style='color: #0048ffff; text-decoration: underline;' href='/company/about'>Learn more about us.</a>`,
        color: '#4ecdc4',
      },
      {
        icon: <Person />,
        question: 'How do I get started?',
        answer:
          "Simply sign up for an account and choose your role (<a style='color: #0048ffff; text-decoration: underline;' href='/recruiter/home'>Recruiter</a> or <a style='color: #0048ffff; text-decoration: underline;' href='/talent/home'>Talent</a>). Complete your profile, and you'll be ready to start posting jobs or applying to openings based on your role.",
        color: '#ff6b6b',
      },
      {
        icon: <AttachMoney />,
        question: `Is ${APP_NAME} free to use?`,
        answer:
          'We offer both free and premium plans. Basic features are available for free, while advanced features like unlimited job postings, priority support, and advanced analytics are available with our premium plans.',
        color: '#ffd93d',
      },
    ],
  },
  {
    id: 'recruiters',
    title: 'For Recruiters',
    icon: <Work />,
    questions: [
      {
        question: 'As a recruiter, how do I post a job opening?',
        answer:
          'Navigate to your <a style="color: #0048ffff; text-decoration: underline;" href="/recruiter/home">recruiter dashboard</a>, click on "Post New Opening," fill in the job details including title, description, requirements, and compensation. You can also add custom assessments to filter candidates.',
      },
      {
        question: 'Can I manage multiple job openings?',
        answer:
          'Yes, you can create and manage unlimited <a style="color: #0048ffff; text-decoration: underline;" href="/recruiter/home">job openings</a> (on premium plans). Each opening has its own pipeline where you can track applicants through different stages.',
      },
      {
        question: 'How do assessments work?',
        answer:
          "You can create custom <a style='color: #0048ffff; text-decoration: underline;' href='/recruiter/assessment'>assessments</a> to evaluate candidates' skills. Assessments can include multiple-choice questions, coding challenges, or custom tasks. Results are automatically scored and displayed in the candidate's profile.",
      },
      {
        question: 'Can I collaborate with my team?',
        answer:
          'Yes, you can invite team members to your agency or company account. Team members can collaborate on job postings, review candidates, and manage the hiring pipeline together.',
      },
    ],
  },
  {
    id: 'talents',
    title: 'For Talents',
    icon: <Person />,
    questions: [
      {
        question: 'As a Job seeker, how do I create a strong profile?',
        answer:
          'Complete all sections of your <a style="color: #0048ffff; text-decoration: underline;" href="/talent/home">profile</a> including work experience, education, skills, and portfolio. Add relevant certifications, upload your resume, and ensure your profile picture is professional.',
      },
      {
        question: 'How do I apply for jobs?',
        answer:
          'Browse available <a style="color: #0048ffff; text-decoration: underline;" href="/openings">openings</a>, click on positions that interest you, and click "Apply." Some positions may require you to complete an assessment or answer additional questions.',
      },
      {
        question: 'Can I track my applications?',
        answer:
          "Yes, your dashboard shows all your <a style=\"color: #0048ffff; text-decoration: underline;\" href=\"/talent/home/applications\">active applications</a> and their current status. You'll receive notifications when there are updates on your applications.",
      },
      {
        question: 'What if I need to update my application?',
        answer:
          'You can update your profile at any time, and changes will be reflected in all your active applications. However, once submitted, you cannot edit application-specific responses.',
      },
    ],
  },
];
