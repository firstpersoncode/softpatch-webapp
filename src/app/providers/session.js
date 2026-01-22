'use client';

import { useCallback, useEffect, useState, useRef } from 'react';
import {
  signOut,
  useGetUser,
  validateGithubToken,
  validateGoogleToken,
  // validateLinkedInToken,
} from '@/app/api/session';
import debounce from 'lodash.debounce';
import { useRouter } from 'next/navigation';
import { LOCAL_STORAGE_KEY_PREFIX } from '@/app/utils/constants';
import { useQueryClient } from '@tanstack/react-query';
import { trackRegistration } from '@/app/utils/analytics';

export const sessionDefaultContext = {
  isReady: false,
  userQuery: {
    isFetching: false,
    isFetched: false,
    error: null,
    status: 'pending',
  },
  user: null,
  forRole: null,
  modal: false,
  modelMode: 'sign-in',
  modalHeader: null,
  modalClosable: false,
};

export function useSessionProvider({ urlHistory, otpVerification }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [user, _setUser] = useState(sessionDefaultContext.user);
  const [forRole, _setForRole] = useState(sessionDefaultContext.forRole);
  const [modal, _setLoginModal] = useState(sessionDefaultContext.modal);
  const [modalMode, _setModalMode] = useState(sessionDefaultContext.modelMode);
  const [modalHeader, _setLoginModalHeader] = useState(
    sessionDefaultContext.modalHeader
  );
  const [modalClosable, setModalClosable] = useState(
    sessionDefaultContext.modalClosable
  );

  const [isReady, setIsReady] = useState(false);
  const [tokenHashChecked, setTokenHashChecked] = useState(false);
  // const [oauthCallbackParams, _setOauthCallbackParams] = useState(null);
  const [emailVerifiedChecked, setEmailVerifiedChecked] = useState(false);
  const hasTrackedRegistration = useRef(false);

  const { data, ...userQuery } = useGetUser();

  // const setOauthCallbackParams = (params) => {
  //   _setOauthCallbackParams(params);
  //   if (!params) localStorage.removeItem(`${LOCAL_STORAGE_KEY_PREFIX}_oauthcb`);
  //   else
  //     localStorage.setItem(
  //       `${LOCAL_STORAGE_KEY_PREFIX}_oauthcb`,
  //       JSON.stringify(params)
  //     );
  // };

  const setUser = useCallback((value) => {
    _setUser(value);
  }, []);

  const setForRole = useCallback((role) => {
    _setForRole(role);
    if (!role) localStorage.removeItem(`${LOCAL_STORAGE_KEY_PREFIX}_forRole`);
    else localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}_forRole`, role);
  }, []);

  const setLoginModal = useCallback((value) => {
    _setLoginModal(value);
  }, []);

  const setLoginModalHeader = useCallback((header) => {
    _setLoginModalHeader(header);
  }, []);

  const setModalMode = useCallback((mode) => {
    _setModalMode(mode);
  }, []);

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

        if (userQuery.status !== 'pending') {
          if (!data) {
            setLoginModal(true);
            setModalMode('sign-in');
          } else if (
            data &&
            configs?.role &&
            data.entity_role !== configs.role
          ) {
            const onSignOut = async () => {
              await signOut();
              setUser(null);
              const keys = ['session', 'talent', 'recruiter'];
              for (const key of keys) {
                queryClient.invalidateQueries({ queryKey: [key] });
                queryClient.removeQueries({ queryKey: [key] });
              }
            };

            onSignOut();
            setLoginModal(true);
            setModalMode('sign-in');
            setLoginModalHeader({
              severity: 'warning',
              title: 'Access Denied',
              content: `You must sign in as a ${configs.role} to access this section.`,
            });
          }
        }
      }, 500),
    [
      isReady,
      tokenHashChecked,
      setForRole,
      setLoginModalHeader,
      userQuery.status,
      setLoginModal,
      data,
      setModalMode,
      queryClient,
      setUser,
    ]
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
    if (savedForRole && savedForRole.trim() !== '') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      _setForRole(savedForRole);
    }
    const savedOauthCb = localStorage.getItem(
      `${LOCAL_STORAGE_KEY_PREFIX}_oauthcb`
    );
    // if (savedOauthCb && savedOauthCb.trim() !== '') {
    //   try {
    //     const params = JSON.parse(savedOauthCb);
    //     _setOauthCallbackParams(params);
    //   } catch (error) {
    //     console.error('Error parsing saved OAuth callback params:', error);
    //   }
    // }
  }, [isReady]);

  useEffect(() => {
    if (!(isReady && !tokenHashChecked)) return;
    // if (!!oauthCallbackParams && !!oauthCallbackParams.token) {
    //   // eslint-disable-next-line react-hooks/set-state-in-effect
    //   setTokenHashChecked(true);
    //   return;
    // }

    const validator = async () => {
      const url = new URL(window.location.href);
      const hash = url.hash;
      const _params = new URLSearchParams(hash.replace('#', '?'));
      const token = _params.get('token');
      const maxAge = _params.get('maxAge');
      const provider = _params.get('provider');
      // const isNewUser = !!Number(_params.get('new_user'));

      if (token && provider) {
        console.log(_params.get('provider'), 'FUUUUCK!');
        try {
          if (provider === 'google') {
            await validateGoogleToken(token, maxAge);
          } else if (provider === 'github') {
            await validateGithubToken(token, maxAge);
          }
        } catch (error) {
          console.error('Error during token validation:', error);
        }

        // setOauthCallbackParams({
        //   token,
        //   provider,
        //   isNewUser,
        // });
      }

      setTokenHashChecked(true);
    };

    validator();
  }, [isReady, tokenHashChecked]);

  useEffect(() => {
    if (!(isReady && data && tokenHashChecked && !emailVerifiedChecked)) return;

    if (data.entity_role === forRole) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUser(data);
      
      // Track new user registration (email_verified is false for new users)
      if (!data.email_verified && !hasTrackedRegistration.current) {
        // Determine sign-in method from URL hash if available
        const url = new URL(window.location.href);
        const hash = url.hash;
        const _params = new URLSearchParams(hash.replace('#', '?'));
        const provider = _params.get('provider');
        const method = provider || 'email';
        
        trackRegistration(data.entity_role, method, data.id);
        hasTrackedRegistration.current = true;
      }
      
      if (
        !data.email_verified &&
        !urlHistory.currentUrl.includes('/email/verification')
      ) {
        otpVerification.setRedirectUrl(urlHistory.currentUrl);
        otpVerification.setCountdownResend(30);
        router.replace('/email/verification');
      }
    } else {
      setUser(null);
      const keys = ['session', data.entity_role, 'entity'];
      for (const key of keys) {
        queryClient.invalidateQueries({ queryKey: [key] });
        queryClient.removeQueries({ queryKey: [key] });
      }
    }

    setEmailVerifiedChecked(true);
  }, [
    isReady,
    data,
    forRole,
    queryClient,
    router,
    tokenHashChecked,
    urlHistory.currentUrl,
    otpVerification.setRedirectUrl,
    otpVerification.setCountdownResend,
    emailVerifiedChecked,
    // otpVerification,
  ]);

  // useEffect(() => {
  //   if (
  //     !(
  //       isReady &&
  //       emailVerifiedChecked &&
  //       user?.entity_role &&
  //       user?.email_verified &&
  //       !!oauthCallbackParams?.token
  //     )
  //   )
  //     return;

  //   const otoken = oauthCallbackParams?.token;
  //   const isNewUser = oauthCallbackParams?.isNewUser || false;

  //   if (!!otoken && isNewUser) {
  //     if (user.entity_role === 'talent')
  //       router.replace('/talent/profile/get-started');
  //     else if (user.entity_role === 'recruiter')
  //       router.replace('/recruiter/profile');
  //   }

  //   // eslint-disable-next-line react-hooks/set-state-in-effect
  //   setOauthCallbackParams(null);
  // }, [
  //   isReady,
  //   oauthCallbackParams,
  //   user?.entity_role,
  //   router,
  //   emailVerifiedChecked,
  //   user?.email_verified,
  // ]);

  return {
    isReady,
    userQuery,
    user,
    modal,
    modalMode,
    modalHeader,
    modalClosable,
    forRole,
    setLoginModal,
    setForRole,
    createCheckSession,
    handleCloseModal,
    setLoginModalHeader,
    setModalMode,
    setModalClosable,
    setUser,
  };
}
