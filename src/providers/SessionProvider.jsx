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
import { LOCAL_STORAGE_KEY_PREFIX } from '@/utils/constants';
import { useQueryClient } from '@tanstack/react-query';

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
  const queryClient = useQueryClient();
  const [user, setUser] = useState(sessionContext.user);
  const [forRole, _setForRole] = useState(sessionContext.forRole);
  const [modal, setLoginModal] = useState(sessionContext.modal);
  const [modalMode, setModalMode] = useState(sessionContext.modelMode);
  const [modalHeader, setLoginModalHeader] = useState(
    sessionContext.modalHeader
  );
  const [modalClosable, setModalClosable] = useState(
    sessionContext.modalClosable
  );

  const [isReady, setIsReady] = useState(false);
  const [tokenHashChecked, setTokenHashChecked] = useState(false);
  const [oauthCallbackParams, setOauthCallbackParams] = useState(null);

  const { data, ...userQuery } = useGetUser();

  const setForRole = (role) => {
    _setForRole(role);
    if (!role) localStorage.removeItem(`${LOCAL_STORAGE_KEY_PREFIX}_forRole`);
    else localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}_forRole`, role);
  };

  const createCheckSession = useCallback(
    (configs) =>
      debounce(async () => {
        if (!isReady || !tokenHashChecked) return;
        if (configs?.role) setForRole(configs.role);
        if (configs?.header) setLoginModalHeader(configs.header);
        setModalClosable(configs?.closable || false);

        if (configs?.isPublic) {
          setLoginModal(false);
          return;
        }

        if (userQuery.isFetched) {
          if (
            !data ||
            (data && configs?.role && data.entity_role !== configs.role)
          ) {
            setLoginModal(true);
            setModalMode('sign-in');
            return;
          }

          // setUser(data);
        }
      }, 500),
    [data, isReady, tokenHashChecked, userQuery.isFetched]
  );

  const handleCloseModal = () => {
    setModalClosable(false);
    setLoginModal(false);
  };

  useEffect(() => {
    if (!isReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsReady(true);
    }
  }, [isReady]);

  useEffect(() => {
    if (!isReady) return;
    const savedForRole = localStorage.getItem(
      `${LOCAL_STORAGE_KEY_PREFIX}_forRole`
    );
    if (savedForRole) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      _setForRole(savedForRole);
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

  useEffect(() => {
    if (data && forRole) {
      if (data.entity_role === forRole) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUser(data);
      } else {
        setUser(null);
        const keys = ['session', data.entity_role, 'entity'];
        for (const key of keys) {
          queryClient.invalidateQueries({ queryKey: [key] });
          queryClient.removeQueries({ queryKey: [key] });
        }
      }
    }
  }, [data, forRole, queryClient]);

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
        setModalClosable,
        setUser,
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
