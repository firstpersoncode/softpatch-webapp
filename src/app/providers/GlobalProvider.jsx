'use client';

import { createContext, useContext, useState, useEffect } from 'react';
// import SessionModal from '@/app/components/SessionModal';
import { sessionDefaultContext, useSessionProvider } from './session';
import { urlHistoryDefaultContext, useUrlHistoryProvider } from './urlHistory';
import {
  otpVerificationDefaultContext,
  useOTPVerificationProvider,
} from './otpVerification';
import {
  dialogWithRouterStateDefaultContext,
  useDialogWithRouterStateProvider,
} from './dialogWithRouterState';
import { openingDefaultContext, useOpeningProvider } from './opening';
import { assessmentDefaultContext, useAssessmentProvider } from './assessment';
import dynamic from 'next/dynamic';

const defaultContext = {
  session: sessionDefaultContext,
  urlHistory: urlHistoryDefaultContext,
  otpVerification: otpVerificationDefaultContext,
  opening: openingDefaultContext,
  assessment: assessmentDefaultContext,
  dialogWithRouterState: dialogWithRouterStateDefaultContext,
};

const GlobalContext = createContext(defaultContext);

export default function GlobalProvider({ children }) {
  const urlHistoryContext = useUrlHistoryProvider();
  const otpVerificationContext = useOTPVerificationProvider();
  const sessionContext = useSessionProvider({
    urlHistory: urlHistoryContext,
    otpVerification: otpVerificationContext,
  });
  const openingContext = useOpeningProvider();
  const assessmentContext = useAssessmentProvider();
  const dialogWithRouterStateContext = useDialogWithRouterStateProvider();

  const [SessionModal, setSessionModal] = useState(null);

  useEffect(() => {
    if (sessionContext.modal && !SessionModal) {
      import('@/app/components/SessionModal').then((mod) => {
        setSessionModal(() => mod.default);
      });
    }
  }, [sessionContext.modal, SessionModal]);

  return (
    <GlobalContext.Provider
      value={{
        session: sessionContext,
        urlHistory: urlHistoryContext,
        otpVerification: otpVerificationContext,
        opening: openingContext,
        assessment: assessmentContext,
        dialogWithRouterState: dialogWithRouterStateContext,
      }}
    >
      {children}
      {SessionModal && (
        <SessionModal
          open={!!sessionContext.modal}
          forRole={sessionContext.forRole}
          header={sessionContext.modalHeader}
          initialMode={sessionContext.modalMode}
          onClose={sessionContext.handleCloseModal}
          closable={sessionContext.modalClosable}
        />
      )}
    </GlobalContext.Provider>
  );
}

export const useGlobalProvider = () => useContext(GlobalContext);
