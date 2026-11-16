"use client";

import React, { useState } from "react";
import { CloudDownload, Plus } from "lucide-react";
import { SubmitDownloadRequestModal } from "./SubmitDownloadRequestModal";

interface TenantDownloadBannerProps {
  onOpenModal?: () => void;
  onRequestSubmitted?: (req: { dataType: string; format: string; timeRange: string }) => void;
}

export const TenantDownloadBanner: React.FC<TenantDownloadBannerProps> = ({
  onOpenModal,
  onRequestSubmitted,
}) => {
  const [internalModalOpen, setInternalModalOpen] = useState(false);

  const handleClick = () => {
    if (onOpenModal) {
      onOpenModal();
    } else {
      setInternalModalOpen(true);
    }
  };

  return (
    <>
      <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-6 shadow-sm flex flex-col items-center justify-center text-center h-full relative overflow-hidden">
        {/* Background Subtle Gradient Glow */}
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-sky-500/10 blur-2xl pointer-events-none" />

        {/* Center Icon & Content */}
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-500/30 bg-sky-950/40 text-sky-400 mb-3.5 shadow-[0_0_20px_rgba(56,189,248,0.2)]">
          <CloudDownload className="h-6 w-6" />
        </div>

        <h3 className="text-base font-bold text-white tracking-tight">
          Need to Download More Data?
        </h3>

        <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed max-w-xs">
          Submit a data download request for your contributed honeypot data. Choose the type, time
          range, and format you need.
        </p>

        {/* CTA Button */}
        <div className="mt-5 w-full max-w-xs">
          <button
            type="button"
            onClick={handleClick}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-white font-semibold py-2.5 px-4 text-xs shadow-md shadow-sky-500/20 transition-all cursor-pointer active:scale-[0.99]"
          >
            <Plus className="h-4 w-4" />
            <span>Submit Download Request</span>
          </button>
        </div>
      </div>

      <SubmitDownloadRequestModal
        isOpen={internalModalOpen}
        onClose={() => setInternalModalOpen(false)}
        onSubmit={(data) => {
          if (onRequestSubmitted) {
            onRequestSubmitted(data);
          }
        }}
      />
    </>
  );
};
