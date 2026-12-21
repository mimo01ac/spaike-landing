"use client";

export default function PrintButton({ label = "Download som PDF" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print shrink-0 border border-ink text-ink px-4 py-2 font-sans text-[15px] font-semibold hover:bg-ink hover:text-white transition-colors"
    >
      {label}
    </button>
  );
}
