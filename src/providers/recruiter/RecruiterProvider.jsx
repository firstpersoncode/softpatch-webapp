'use client';

import { createContext, useContext } from 'react';
import { entityDefaultContext, useEntityProvider } from './entity';
import { companyDefaultContext, useCompanyProvider } from './company';
import { openingDefaultContext, useOpeningProvider } from './opening';
import {
  talentGroupDefaultContext,
  useTalentGroupProvider,
} from './talentGroup';
import { assessmentDefaultContext, useAssessmentProvider } from './assessment';

const defaultContext = {
  entity: entityDefaultContext,
  company: companyDefaultContext,
  opening: openingDefaultContext,
  talentGroup: talentGroupDefaultContext,
  assessment: assessmentDefaultContext,
};

const RecruiterContext = createContext(defaultContext);

export default function RecruiterProvider({ children }) {
  const entityContext = useEntityProvider();
  const companyContext = useCompanyProvider({
    entity: entityContext,
  });
  const openingContext = useOpeningProvider({
    company: companyContext,
  });
  const talentGroupContext = useTalentGroupProvider();
  const assessmentContext = useAssessmentProvider();

  return (
    <RecruiterContext.Provider
      value={{
        entity: entityContext,
        company: companyContext,
        opening: openingContext,
        talentGroup: talentGroupContext,
        assessment: assessmentContext,
      }}
    >
      {children}
    </RecruiterContext.Provider>
  );
}

export const useRecruiterProvider = () => useContext(RecruiterContext);
