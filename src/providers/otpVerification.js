'use client';

import { LOCAL_STORAGE_KEY_PREFIX } from '@/utils/constants';
import { useCallback, useEffect, useState } from 'react';
import { validateEmail } from '@/utils/helpers';

export function useOTPVerificationProvider(defaultContext, otherContexts) {
  const [isReady, setIsReady] = useState(false);
  const [form, _setForm] = useState(defaultContext.form);
  const [mode, setMode] = useState(defaultContext.mode);
  const [countdownResend, _setCountdownResend] = useState(
    defaultContext.countdownResend
  );
  const [redirectUrl, _setRedirectUrl] = useState(defaultContext.redirectUrl);

  const setCountdownResend = useCallback(
    (value) => {
      if (!isReady) return;

      if (typeof value === 'function') {
        _setCountdownResend((prev) => {
          const newValue = value(prev);
          localStorage.setItem(
            `${LOCAL_STORAGE_KEY_PREFIX}cpcr`,
            newValue.toString()
          );
          return newValue;
        });
      } else {
        _setCountdownResend(value);
        localStorage.setItem(
          `${LOCAL_STORAGE_KEY_PREFIX}cpcr`,
          value.toString()
        );
      }
    },
    [isReady]
  );

  const setForm = useCallback((newForm) => {
    _setForm((prev) => {
      localStorage.setItem(
        `${LOCAL_STORAGE_KEY_PREFIX}cpf`,
        JSON.stringify({ ...prev, ...newForm })
      );
      return { ...prev, ...newForm };
    });
  }, []);

  const validate = () => {
    const errs = {};

    if (!form.email) {
      errs.email = 'Email required';
    } else if (!validateEmail(form.email)) {
      errs.email = 'Invalid email, please try again.';
    }

    return errs;
  };

  const setRedirectUrl = (url) => {
    _setRedirectUrl(url);
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}cpru`, url);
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

      const savedCountdownResend = localStorage.getItem(
        `${LOCAL_STORAGE_KEY_PREFIX}cpcr`
      );
      if (savedCountdownResend) {
        const parsedCountdown = parseInt(savedCountdownResend, 10);
        if (!isNaN(parsedCountdown)) {
          _setCountdownResend(parsedCountdown);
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
    let timer;
    if (countdownResend > 0 && mode === 'verification') {
      timer = setTimeout(() => {
        setCountdownResend((v) => v - 1);
      }, 1000);
    }

    return () => {
      clearTimeout(timer);
    };
  }, [countdownResend, setCountdownResend, mode]);

  return {
    form,
    mode,
    countdownResend,
    setForm,
    setMode,
    setCountdownResend,
    validate,
    redirectUrl,
    setRedirectUrl,
  };
}
