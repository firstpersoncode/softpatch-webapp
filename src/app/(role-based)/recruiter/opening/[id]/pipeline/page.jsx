'use client';

import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useEffect } from 'react';

export default function OpeningPipelinePage() {
  const {
    session: { createCheckSession },
  } = useGlobalProvider();

  useEffect(() => {
    const checkSession = createCheckSession({
      role: 'recruiter',
      header: {
        title: 'Welcome Back!',
        content: 'Please sign in to continue working on the job opening.',
      },
    });

    checkSession();

    return () => {
      checkSession.cancel();
    };
  }, [createCheckSession]);

  return <div>Opening Pipeline Page</div>;
}
