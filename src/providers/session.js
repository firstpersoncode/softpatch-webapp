'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  signOut,
  useGetUser,
  validateGoogleToken,
  validateLinkedInToken,
} from '@/services/session';
import debounce from 'lodash.debounce';
import { useRouter } from 'next/navigation';
import { LOCAL_STORAGE_KEY_PREFIX } from '@/utils/constants';
import { useQueryClient } from '@tanstack/react-query';
import { ConstructionOutlined } from '@mui/icons-material';

export function useSessionProvider(defaultContext, otherContexts) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [user, setUser] = useState(defaultContext.user);
  const [forRole, _setForRole] = useState(defaultContext.forRole);
  const [modal, setLoginModal] = useState(defaultContext.modal);
  const [modalMode, setModalMode] = useState(defaultContext.modelMode);
  const [modalHeader, setLoginModalHeader] = useState(
    defaultContext.modalHeader
  );
  const [modalClosable, setModalClosable] = useState(
    defaultContext.modalClosable
  );

  const [isReady, setIsReady] = useState(false);
  const [tokenHashChecked, setTokenHashChecked] = useState(false);
  const [oauthCallbackParams, _setOauthCallbackParams] = useState(null);
  const [emailVerifiedChecked, setEmailVerifiedChecked] = useState(false);

  const { data, ...userQuery } = useGetUser();

  const setOauthCallbackParams = (params) => {
    _setOauthCallbackParams(params);
    if (!params) localStorage.removeItem(`${LOCAL_STORAGE_KEY_PREFIX}_oauthcb`);
    else
      localStorage.setItem(
        `${LOCAL_STORAGE_KEY_PREFIX}_oauthcb`,
        JSON.stringify(params)
      );
  };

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
              const keys = ['session', data.entity_role, 'entity'];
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
    [data, isReady, tokenHashChecked, userQuery.status, queryClient]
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
    if (savedOauthCb && savedOauthCb.trim() !== '') {
      try {
        const params = JSON.parse(savedOauthCb);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        _setOauthCallbackParams(params);
      } catch (error) {
        console.error('Error parsing saved OAuth callback params:', error);
      }
    }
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

        setOauthCallbackParams({
          token,
          provider,
          isNewUser,
        });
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
      if (
        !data.email_verified &&
        !otherContexts.urlHistory.currentUrl.includes('/email/verification')
      ) {
        otherContexts.otpVerification.setRedirectUrl(
          otherContexts.urlHistory.currentUrl
        );
        otherContexts.otpVerification.setCountdownResend(30);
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
    otherContexts.urlHistory.currentUrl,
    otherContexts.otpVerification.setRedirectUrl,
    otherContexts.otpVerification.setCountdownResend,
    emailVerifiedChecked,
    // otherContexts.otpVerification,
  ]);

  useEffect(() => {
    console.log('OAuth Callback Params Changed:', {
      isReady,
      emailVerifiedChecked,
      oauthCallbackParams,
      userEntityRole: user?.entity_role,
      userEmailVerified: user?.email_verified,
    });
    if (
      !(
        isReady &&
        emailVerifiedChecked &&
        user?.entity_role &&
        user?.email_verified &&
        !!oauthCallbackParams?.token
      )
    )
      return;

    const otoken = oauthCallbackParams?.token;
    const isNewUser = oauthCallbackParams?.isNewUser || false;

    if (!!otoken && isNewUser) {
      if (user.entity_role === 'talent')
        router.replace('/talent/profile/get-started');
      else if (user.entity_role === 'recruiter')
        router.replace('/recruiter/profile');
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOauthCallbackParams(null);
  }, [
    isReady,
    oauthCallbackParams,
    user?.entity_role,
    router,
    emailVerifiedChecked,
    user?.email_verified,
  ]);

  return {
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
