'use client';

import { useGlobalProvider } from '@/providers/GlobalProvider';
import { Close } from '@mui/icons-material';
import { IconButton, Dialog as MuiDialog } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';

export default function Dialog({
  id: dialogId = 'mui-dialog',
  open: _open,
  onClose,
  children,
  disableCloseButton = false,
  ...props
}) {
  //   const router = useRouter();
  //   const onCloseModal = useCallback(() => {
  //     onClose();
  //     window.history.replaceState(
  //       {},
  //       ''
  //       //   window.location.pathname + window.location.search
  //     );
  //   }, [onClose]);

  //   useEffect(() => {
  //     if (!open) return;
  //     const windowHistoryStates = window.history.state || [];
  //     console.log('windowHistoryStates', windowHistoryStates);
  //     // window.history.pushState({}, '', '#' + dialogId);
  //     // current router state
  //     router.push(window.location.href, {
  //       shallow: true,
  //       state: { modals: true },
  //     });
  //     window.addEventListener('popstate', onClose);
  //     return () => {
  //       window.removeEventListener('popstate', onClose);
  //     };
  //   }, [open, onClose, dialogId, router]);

  const {
    dialogWithRouterState: {
      openedDialogs,
      closedByPopState,
      openDialog,
      closeDialog,
      removeDialogIdFromClosedByPopState,
    },
  } = useGlobalProvider();

  const opened = useMemo(
    () => _open && openedDialogs.includes(dialogId),
    [_open, openedDialogs, dialogId]
  );

  useEffect(() => {
    if (_open) {
      openDialog(dialogId);
    } else {
      closeDialog(dialogId);
      removeDialogIdFromClosedByPopState(dialogId);
    }
  }, [
    _open,
    dialogId,
    openDialog,
    closeDialog,
    removeDialogIdFromClosedByPopState,
  ]);

  useEffect(() => {
    if (closedByPopState.includes(dialogId)) {
      onClose();
    }
  }, [closedByPopState, dialogId, onClose]);

  return (
    <MuiDialog open={opened} onClose={onClose} {...props}>
      {!disableCloseButton && (
        <IconButton
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
          onClick={onClose}
        >
          <Close />
        </IconButton>
      )}
      {children}
    </MuiDialog>
  );
}
