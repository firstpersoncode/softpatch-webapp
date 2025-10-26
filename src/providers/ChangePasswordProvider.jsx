'use client';

import { LOCAL_STORAGE_KEY_PREFIX } from '@/utils/constants';
import { createContext, useContext, useEffect, useState } from 'react';
import { validateEmail } from '@/utils/helpers';
import { useCommon } from './CommonProvider';

const talentCommonContext = {
  form: {
    email: '',
  },
  mode: 'request', // 'request' | 'verification' | 'reset'
  countdownResend: 60,
  redirectUrl: '',
};

const ChangePasswordContext = createContext(talentCommonContext);

export default function ChangePasswordProvider({ children }) {
  const [isReady, setIsReady] = useState(false);
  const [form, _setForm] = useState(talentCommonContext.form);
  const [mode, setMode] = useState(talentCommonContext.mode);
  const [countdownResend, setCountdownResend] = useState(
    talentCommonContext.countdownResend
  );
  const [redirectUrl, _setRedirectUrl] = useState(
    talentCommonContext.redirectUrl
  );
  const { lastUrl } = useCommon();

  const setForm = (newForm) => {
    _setForm((prev) => ({ ...prev, ...newForm }));
    localStorage.setItem(
      `${LOCAL_STORAGE_KEY_PREFIX}cpf`,
      JSON.stringify({ ...form, ...newForm })
    );
  };

  const validate = () => {
    const errs = {};

    if (!form.email) {
      errs.email = 'Email required';
    } else if (!validateEmail(form.email)) {
      errs.email = 'Invalid email, please try again.';
    }

    return errs;
  };

  const setRedirectUrl = () => {
    if (lastUrl && !lastUrl.includes('/password/change')) {
      _setRedirectUrl(lastUrl);
      localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}cpru`, lastUrl);
    }
  };

  useEffect(() => {
    if (!isReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsReady(true);
      const savedForm = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}cpf`);
      if (savedForm) {
        try {
          const parsedSavedForm = JSON.parse(savedForm);
          _setForm(parsedSavedForm);
        } catch (e) {
          console.error('Error parsing saved change password form:', e);
        }
      }

      const savedRedirectUrl = localStorage.getItem(
        `${LOCAL_STORAGE_KEY_PREFIX}cpru`
      );
      if (savedRedirectUrl) {
        _setRedirectUrl(savedRedirectUrl);
      }
    }
  }, [isReady]);

  useEffect(() => {
    if (!isReady) return;

    let timer;
    if (countdownResend > 0 && mode === 'verification') {
      timer = setTimeout(() => {
        setCountdownResend((v) => v - 1);
      }, 1000);
    }

    return () => {
      clearTimeout(timer);
    };
  }, [isReady, countdownResend, mode]);

  return (
    <ChangePasswordContext.Provider
      value={{
        form,
        mode,
        countdownResend,
        setForm,
        setMode,
        setCountdownResend,
        validate,
        redirectUrl,
        setRedirectUrl,
      }}
    >
      {children}
    </ChangePasswordContext.Provider>
  );
}

export const useChangePassword = () => useContext(ChangePasswordContext);
