"use client";

import { useEffect, useRef } from "react";

interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  ariaLabelledBy: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Accessible native <dialog> wrapper that manages modal opening/closing,
 * backdrop click dismissal, body scroll locking, and focus restoration.
 */
export default function ModalDialog({
  open,
  onClose,
  ariaLabelledBy,
  className = "",
  children,
}: ModalDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open) {
      if (document.activeElement instanceof HTMLElement) {
        openerRef.current = document.activeElement;
      }
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleClose = () => {
    const anyOpenDialog = document.querySelector("dialog[open]");
    if (!anyOpenDialog) {
      document.body.style.overflow = "";
    }
    const opener = openerRef.current;
    if (opener && opener.isConnected) {
      opener.focus();
    }
    onClose();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={ariaLabelledBy}
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
      className={className}
    >
      {children}
    </dialog>
  );
}
