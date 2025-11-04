import TalentCommonProvider from '@/providers/talent/TalentCommonProvider';

export default function PageLayout({ children }) {
  return <TalentCommonProvider>{children}</TalentCommonProvider>;
}
