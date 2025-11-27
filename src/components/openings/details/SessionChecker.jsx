'use client';

import { useGlobalProvider } from '@/providers/GlobalProvider';
import { Children, cloneElement, useEffect } from 'react';

export default function SessionChecker({ children }) {
  const {
    session: { user, userQuery, createCheckSession },
  } = useGlobalProvider();

  useEffect(() => {
    const checkSession = createCheckSession({
      isPublic: true,
      closable: true,
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  return (
    <>
      {Children.map(children, (child) =>
        cloneElement(child, {
          sessionUser: user,
          sessionUserQuery: userQuery,
        })
      )}
    </>
  );
}
