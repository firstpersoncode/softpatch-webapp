'use client';

import { createContext, useContext } from 'react';
import { entityDefaultContext, useEntityProvider } from './entity';

const defaultContext = {
  entity: entityDefaultContext,
};

const TalentContext = createContext(defaultContext);

export default function TalentProvider({ children }) {
  const entityContext = useEntityProvider();

  return (
    <TalentContext.Provider value={{ entity: entityContext }}>
      {children}
    </TalentContext.Provider>
  );
}

export const useTalentProvider = () => useContext(TalentContext);
