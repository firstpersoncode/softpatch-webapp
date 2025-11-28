'use client';

import { createContext, useContext } from 'react';
import { entityDefaultContext, useEntityProvider } from './entity';
import { openingDefaultContext, useOpeningProvider } from './opening';

const defaultContext = {
  entity: entityDefaultContext,
  opening: openingDefaultContext,
};

const TalentContext = createContext(defaultContext);

export default function TalentProvider({ children }) {
  const entityContext = useEntityProvider();
  const openingContext = useOpeningProvider();

  return (
    <TalentContext.Provider
      value={{ entity: entityContext, opening: openingContext }}
    >
      {children}
    </TalentContext.Provider>
  );
}

export const useTalentProvider = () => useContext(TalentContext);
