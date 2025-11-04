'use client';

import { LOCAL_STORAGE_KEY_PREFIX } from '@/utils/constants';
import { usePathname, useSearchParams } from 'next/navigation';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const commonContext = {
  currentUrl: null,
  lastUrl: null,
};

const CommonContext = createContext(commonContext);

export default function CommonProvider({ children }) {
  const [isReady, setIsReady] = useState(false);
  const [currentUrl, setCurrentUrl] = useState(commonContext.currentUrl);
  const [lastUrl, setLastUrl] = useState(commonContext.lastUrl);

  useEffect(() => {
    if (!isReady) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsReady(true);

      const savedCurrentUrl = localStorage.getItem(
        `${LOCAL_STORAGE_KEY_PREFIX}cu`
      );
      const savedLastUrl = localStorage.getItem(
        `${LOCAL_STORAGE_KEY_PREFIX}clu`
      );
      if (savedCurrentUrl) {
        setCurrentUrl(savedCurrentUrl);
      }
      if (savedLastUrl) {
        setLastUrl(savedLastUrl);
      }
    }
  }, [isReady]);

  const pathname = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return window.location.pathname;
  }, []);
  const queryString = useMemo(() => {
    if (typeof window === 'undefined') return '';

    const params = new URLSearchParams(window.location.search).toString();
    return params ? params : '';
  }, []);
  const fullPath = useMemo(() => {
    if (queryString) {
      return `${pathname}?${queryString}`;
    }
    return pathname;
  }, [pathname, queryString]);

  useEffect(() => {
    if (!isReady) return;
    const handleRouteChange = (url) => {
      setCurrentUrl((lastUrl) => {
        if (lastUrl === url) return lastUrl;
        setLastUrl(lastUrl);
        localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}clu`, lastUrl);
        localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}cu`, url);
        return url;
      });
    };

    handleRouteChange(fullPath);
  }, [isReady, fullPath]);

  return (
    <CommonContext.Provider value={{ currentUrl, lastUrl }}>
      {children}
    </CommonContext.Provider>
  );
}

export const useCommon = () => useContext(CommonContext);
