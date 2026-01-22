import RecruiterProvider from '@/app/providers/recruiter/RecruiterProvider';

export default function PageLayout({ children }) {
  return <RecruiterProvider>{children}</RecruiterProvider>;
}
