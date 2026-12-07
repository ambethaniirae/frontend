'use client';

import { useEffect, useId, useRef, useState } from 'react';

const STORAGE_KEY = 'editorial_age_confirmed';

export default function AgeGateModal({ brandName = 'Ayah Bella' }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const [confirmed, setConfirmed] = useState(true);

  useEffect(() => {
    const isVerified = window.sessionStorage.getItem(STORAGE_KEY) === 'true';
    if (!isVerified) {
      setConfirmed(false);
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!confirmed && !dialog.open) {
      dialog.showModal();
    } else if (confirmed && dialog.open) {
      dialog.close();
    }
  }, [confirmed]);

  const handleAccept = () => {
    window.sessionStorage.setItem(STORAGE_KEY, 'true');
    setConfirmed(true);
  };

  if (confirmed) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => e.preventDefault()}
      className="m-auto w-full max-w-md border border-[#e7e2da] bg-[#faf8f5] p-8 text-center text-[#1c1917] shadow-2xl sm:p-10"
    >
      <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#a68a64]">
        Age Verification Notice
      </p>
      <h1 id={titleId} className="mt-3 font-editorial text-3xl font-normal tracking-wide text-[#1c1917]">
        {brandName}
      </h1>
      <div className="mx-auto my-5 h-px w-16 bg-[#d6cec2]" />
      <p className="text-xs leading-relaxed text-[#57534e]">
        This website contains adult-oriented editorial content intended strictly for consenting
        adults aged 18 years or older (or the age of majority in your jurisdiction). By entering,
        you confirm that you meet this requirement.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={handleAccept}
          className="bg-[#1c1917] px-7 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-[#faf8f5] transition-colors hover:bg-[#a68a64]"
        >
          I Am 18+ · Enter
        </button>
        <a
          href="https://www.google.com"
          className="border border-[#d6cec2] px-7 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-[#57534e] transition-colors hover:border-[#1c1917] hover:text-[#1c1917]"
        >
          Exit
        </a>
      </div>
    </dialog>
  );
}
