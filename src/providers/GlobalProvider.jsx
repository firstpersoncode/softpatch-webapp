'use client';

import { createContext, useContext } from 'react';
import SessionModal from '@/components/SessionModal';
import { useSessionProvider } from './session';
import { useUrlHistoryProvider } from './urlHistory';
import { useOTPVerificationProvider } from './otpVerification';
import { useDialogWithRouterStateProvider } from './dialogWithRouterState';

const defaultContext = {
  session: {
    userQuery: {
      isFetching: false,
      isFetched: false,
      error: null,
      status: 'pending'
    },
    user: null,
    forRole: null,
    modal: false,
    modelMode: 'sign-in',
    modalHeader: null,
    modalClosable: false,
  },
  urlHistory: {
    currentUrl: null,
    lastUrl: null,
  },
  otpVerification: {
    form: {
      email: '',
    },
    mode: 'request',
    countdownResend: 0,
    redirectUrl: null,
  },
  dialogWithRouterState: {
    openedDialogs: [],
    closedByPopState: [],
  },
};

const GlobalContext = createContext(defaultContext);

export default function GlobalProvider({ children }) {
  const urlHistoryContext = useUrlHistoryProvider(defaultContext.urlHistory);
  const otpVerificationContext = useOTPVerificationProvider(
    defaultContext.otpVerification,
    {
      urlHistory: urlHistoryContext,
    }
  );
  const sessionContext = useSessionProvider(defaultContext.session, {
    urlHistory: urlHistoryContext,
    otpVerification: otpVerificationContext,
  });
  const dialogWithRouterStateContext = useDialogWithRouterStateProvider(
    defaultContext.dialogWithRouterState
  );

  return (
    <GlobalContext.Provider
      value={{
        session: sessionContext,
        urlHistory: urlHistoryContext,
        otpVerification: otpVerificationContext,
        dialogWithRouterState: dialogWithRouterStateContext
      }}
    >
      {children}
      <SessionModal
        open={!!sessionContext.modal}
        forRole={sessionContext.forRole}
        header={sessionContext.modalHeader}
        initialMode={sessionContext.modalMode}
        onClose={sessionContext.handleCloseModal}
        closable={sessionContext.modalClosable}
      />
    </GlobalContext.Provider>
  );
}

export const useGlobalProvider = () => useContext(GlobalContext);
