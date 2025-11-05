'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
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
import { useRouter } from 'next/navigation';

const sessionContext = {
  userQuery: {
    isFetching: false,
    isFetched: false,
    error: null,
  },
  user: null,
  forRole: null,
  modal: false,
  modelMode: 'sign-in',
  modalHeader: null,
  modalClosable: false,
};

const SessionContext = createContext(sessionContext);

export default function SessionProvider({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(sessionContext.user);
  const [forRole, setForRole] = useState(sessionContext.forRole);
  const [modal, setLoginModal] = useState(sessionContext.modal);
  const [modalMode, setModalMode] = useState(sessionContext.modelMode);
  const [modalHeader, setLoginModalHeader] = useState(
    sessionContext.modalHeader
  );
  const [modalClosable, setModalClosable] = useState(sessionContext.modalClosable);

  const [isReady, setIsReady] = useState(false);
  const [tokenHashChecked, setTokenHashChecked] = useState(false);
  const [oauthCallbackParams, setOauthCallbackParams] = useState(null);

  const { data, ...userQuery } = useGetUser();

  const createCheckSession = useCallback(
    (configs) =>
      debounce(async () => {
        if (!isReady || !tokenHashChecked) return;
        if (userQuery.isFetched) {
          if (!data) {
            setModalClosable(configs?.closable || false);
            if (configs?.isPublic) return;
            setLoginModal(true);
            setModalMode('sign-in');
            setForRole(configs?.role);
            if (configs?.header) {
              setLoginModalHeader(configs.header);
            }
          } else {
            if (configs?.role && configs.role !== data.entity_role) {
              setModalClosable(configs?.closable || false);
              setLoginModal(true);
              setModalMode('sign-in');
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

    const validator = async () => {
      const url = new URL(window.location.href);
      const hash = url.hash;
      const _params = new URLSearchParams(hash.replace('#', '?'));
      const token = _params.get('token');
      const provider = _params.get('provider');
      const isNewUser = !!Number(_params.get('new_user'));

      if (token && provider) {
        try {
          if (provider === 'google') {
            await validateGoogleToken(token);
          } else if (provider === 'linkedin') {
            await validateLinkedInToken(token);
          }
        } catch (error) {
          console.error('Error during token validation:', error);
        }
      }

      if (!oauthCallbackParams)
        setOauthCallbackParams({
          token,
          provider,
          isNewUser,
        });

      setTokenHashChecked(true);
    };

    validator();
  }, [isReady, oauthCallbackParams, tokenHashChecked]);

  useEffect(() => {
    const otoken = oauthCallbackParams?.token;
    const isNewUser = oauthCallbackParams?.isNewUser || false;

    if (!!otoken && isNewUser && user?.entity_role === 'talent') {
      router.push('/talent/profile/get-started');
    }
  }, [oauthCallbackParams, user?.entity_role, router]);

  return (
    <SessionContext.Provider
      value={{
        userQuery,
        user,
        modal,
        setLoginModal,
        setForRole,
        createCheckSession,
        handleCloseModal,
        setLoginModalHeader,
        setModalMode,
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
        initialMode={modalMode}
        onClose={handleCloseModal}
        closable={modalClosable}
      />
    </SessionContext.Provider>
  );
}

export const useSession = () => useContext(SessionContext);
