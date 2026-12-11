"use client";

import { useEnquiry } from "./EnquiryProvider";

export default function EnquiryButton({
  children,
  className = "btn btn-primary",
  note,
}: {
  children: React.ReactNode;
  className?: string;
  note?: string;
}) {
  const { open } = useEnquiry();
  return (
    <button type="button" className={className} onClick={() => open(note)}>
      {children}
    </button>
  );
}
