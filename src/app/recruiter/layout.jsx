import RecruiterProvider from '@/providers/recruiter/RecruiterProvider';

export default function PageLayout({ children }) {
  return <RecruiterProvider>{children}</RecruiterProvider>;
}
