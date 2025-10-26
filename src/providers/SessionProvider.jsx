'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  useGetUser,
  validateGoogleToken,
  validateLinkedInToken,
} from '@/services/session';
import SessionModal from '@/components/SessionModal';
import debounce from 'lodash.debounce';
import { Box } from '@mui/material';

const sessionContext = {
  userQuery: {
    isFetching: false,
    isFetched: false,
    error: null,
  },
  user: null,
  forRole: null,
  modal: false,
  modalHeader: null,
};

const SessionContext = createContext(sessionContext);

const googleValidator = async (token) => {
  try {
    await validateGoogleToken(token);
  } catch (error) {
    console.error('Error validating Google token:', error);
  }
};

const linkedInValidator = async (token) => {
  try {
    await validateLinkedInToken(token);
  } catch (error) {
    console.error('Error validating LinkedIn token:', error);
  }
};

export default function SessionProvider({ children }) {
  const [user, setUser] = useState(sessionContext.user);
  const [forRole, setForRole] = useState(sessionContext.forRole);
  const [modal, setLoginModal] = useState(sessionContext.modal);
  const [modalHeader, setLoginModalHeader] = useState(
    sessionContext.modalHeader
  );

  const [isReady, setIsReady] = useState(false);
  const [tokenHashChecked, setTokenHashChecked] = useState(false);

  const { data, ...userQuery } = useGetUser();

  const createCheckSession = useCallback(
    (configs) =>
      debounce(async () => {
        if (!isReady || !tokenHashChecked) return;
        if (userQuery.isFetched) {
          if (!data) {
            setLoginModal(true);
            setForRole(configs?.role);
            if (configs?.header) {
              setLoginModalHeader(configs.header);
            }
          } else {
            if (configs?.role && configs.role !== data.entity_role) {
              setLoginModal(true);
              setForRole(configs.role);
              if (configs?.header) {
                setLoginModalHeader(configs.header);
              }
              return;
            }

            setUser(data);
          }
        }
      }, 500),
    [data, isReady, tokenHashChecked, userQuery.isFetched]
  );

  const handleCloseModal = () => {
    setLoginModal(false);
    setForRole(null);
    setLoginModalHeader(null);
  };

  useEffect(() => {
    if (!isReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsReady(true);
    }
  }, [isReady]);

  useEffect(() => {
    if (!isReady || tokenHashChecked) return;

    const url = new URL(window.location.href);
    const hash = url.hash;
    const params = new URLSearchParams(hash.replace('#', '?'));
    const token = params.get('token');
    const provider = params.get('provider');

    if (token && provider) {
      if (provider === 'google') {
        googleValidator(token);
      } else if (provider === 'linkedin') {
        linkedInValidator(token);
      }
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTokenHashChecked(true);
  }, [isReady, tokenHashChecked]);

  return (
    <SessionContext.Provider
      value={{
        userQuery,
        user,
        modal,
        setLoginModal,
        createCheckSession,
        handleCloseModal,
      }}
    >
      {children}
      {!!modal && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 1300,
            filter: 'blur(2px)',
            backdropFilter: 'blur(2px)',
            pointerEvents: 'none',
          }}
        />
      )}
      <SessionModal
        open={!!modal}
        forRole={forRole}
        header={modalHeader}
        onClose={handleCloseModal}
      />
    </SessionContext.Provider>
  );
}

export const useSession = () => useContext(SessionContext);
