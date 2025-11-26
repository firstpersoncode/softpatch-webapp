'use client';

import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

export const dialogWithRouterStateDefaultContext = {
  openedDialogs: [],
  closedByPopState: [],
};

export function useDialogWithRouterStateProvider() {
  const pathname = usePathname();
  const [openedDialogs, setOpenedDialogs] = useState(
    dialogWithRouterStateDefaultContext.openedDialogs
  );
  const [closedByPopState, setClosedByPopState] = useState(
    dialogWithRouterStateDefaultContext.closedByPopState
  );

  const openDialog = useCallback((dialogId) => {
    let res = [];
    setOpenedDialogs((prev) => {
      res = prev;
      if (res.includes(dialogId)) return res;
      res = [...res, dialogId];
      return res;
    });

    const currentSearch = window.location.search
      .replace('?', '')
      .split('&')
      .filter((param) => !param.startsWith('dialogIds='))
      .join('&');
    let hashDialogIds = '';
    if (res.length > 0) {
      hashDialogIds = 'dialogIds=' + res.join('+');
    }
    window.history.pushState(
      {},
      '',
      currentSearch
        ? hashDialogIds
          ? '?' + currentSearch + '&' + hashDialogIds
          : '?' + currentSearch
        : hashDialogIds
        ? '?' + hashDialogIds
        : window.location.pathname + window.location.hash
    );
  }, []);

  const closeDialog = useCallback((dialogId) => {
    let res = [];
    setOpenedDialogs((prev) => {
      res = prev;
      if (!res.includes(dialogId)) return res;
      res = res.filter((id) => id !== dialogId);
      return res;
    });

    const currentSearch = window.location.search
      .replace('?', '')
      .split('&')
      .filter((param) => !param.startsWith('dialogIds='))
      .join('&');
    let hashDialogIds = '';
    if (res.length > 0) {
      hashDialogIds = 'dialogIds=' + res.join('+');
    }
    window.history.replaceState(
      {},
      '',
      currentSearch
        ? hashDialogIds
          ? '?' + currentSearch + '&' + hashDialogIds
          : '?' + currentSearch
        : hashDialogIds
        ? '?' + hashDialogIds
        : window.location.pathname + window.location.hash
    );
  }, []);

  const removeDialogIdFromClosedByPopState = useCallback((dialogId) => {
    setClosedByPopState((prev) => prev.filter((id) => id !== dialogId));
  }, []);

  // useEffect(() => {
  //   const hash = window.location.hash.replace('#', '');
  //   if (hash) {
  //     const dialogIds = hash.split('&');
  //     // eslint-disable-next-line react-hooks/set-state-in-effect
  //     setOpenedDialogs(dialogIds);
  //   }
  // }, []);

  useEffect(() => {
    const handlePopState = () => {
      let res = [];
      setOpenedDialogs((prev) => {
        res = prev;
        const lastItem = res[res.length - 1];
        if (!lastItem) return res;
        setClosedByPopState((prevClosed) => {
          if (prevClosed.includes(lastItem)) return prevClosed;
          return [...prevClosed, lastItem];
        });
        res = res.filter((id) => id !== lastItem);
        return res;
      });

      const currentSearch = window.location.search
        .replace('?', '')
        .split('&')
        .filter((param) => !param.startsWith('dialogIds='))
        .join('&');
      let hashDialogIds = '';
      if (res.length > 0) {
        hashDialogIds = 'dialogIds=' + res.join('+');
      }
      window.history.replaceState(
        {},
        '',
        currentSearch
          ? hashDialogIds
            ? '?' + currentSearch + '&' + hashDialogIds
            : '?' + currentSearch
          : hashDialogIds
          ? '?' + hashDialogIds
          : window.location.pathname + window.location.hash
      );
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpenedDialogs([]);
    setClosedByPopState([]);

    // const hasOpenedDialogs = window.location.search
    //   .replace('?', '')
    //   .split('&')
    //   .filter((param) => param.startsWith('dialogIds='))
    //   .join('&');

    //   console.log(hasOpenedDialogs)

    // window.history.replaceState(
    //   {},
    //   '',
    //   hasOpenedDialogs
    //     ? window.location.href.replace(hasOpenedDialogs, 'dialogIds=')
    //     : window.location.href
    // );
  }, [pathname]);

  return {
    openedDialogs,
    closedByPopState,
    openDialog,
    closeDialog,
    removeDialogIdFromClosedByPopState,
  };
}
