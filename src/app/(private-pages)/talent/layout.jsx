import TalentProvider from '@/app/providers/talent/TalentProvider';

export default function PageLayout({ children }) {
  return <TalentProvider>{children}</TalentProvider>;
}
