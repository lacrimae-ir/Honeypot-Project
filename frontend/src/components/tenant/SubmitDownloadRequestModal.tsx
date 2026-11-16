"use client";

import React, { useState } from "react";
import { X, CloudDownload, CheckCircle2 } from "lucide-react";

interface SubmitDownloadRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newRequest: { dataType: string; format: string; timeRange: string }) => void;
}

export const SubmitDownloadRequestModal: React.FC<SubmitDownloadRequestModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [dataType, setDataType] = useState("Raw Logs (SSH)");
  const [format, setFormat] = useState("GZ Archive (.tar.gz)");
  const [range, setRange] = useState("Last 7 Days");
  const [notes, setNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      onSubmit({ dataType, format, timeRange: range });
      setIsSubmitted(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-lg rounded-2xl border border-zinc-700/80 bg-[#0e1320] p-6 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 pb-4 border-b border-zinc-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/30">
            <CloudDownload className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Submit Data Download Request
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Export raw logs, network PCAP files, or processed honeypot metrics.
            </p>
          </div>
        </div>

        {isSubmitted ? (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 animate-bounce">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h4 className="text-base font-bold text-white">Download Request Submitted!</h4>
            <p className="text-xs text-zinc-400 max-w-xs">
              Your request is now in queue under status{" "}
              <strong className="text-amber-400">Pending</strong>. You will receive notification
              when extraction finishes.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-xs">
            {/* Data Type */}
            <div>
              <label className="block font-medium text-zinc-300 mb-1.5">
                Data Stream / Service
              </label>
              <select
                value={dataType}
                onChange={(e) => setDataType(e.target.value)}
                className="w-full rounded-xl border border-zinc-700/80 bg-zinc-900/90 px-3.5 py-2.5 text-zinc-200 focus:outline-none focus:border-sky-500/60"
              >
                <option value="Raw Logs (SSH)">Raw Logs (SSH - Port 22)</option>
                <option value="PCAP (HTTP/HTTPS)">PCAP Network Packet Capture (HTTP/HTTPS)</option>
                <option value="Processed Logs">Normalized & Enriched Events (All Services)</option>
                <option value="PCAP (RDP)">PCAP Captures (RDP - Port 3389)</option>
                <option value="Raw Logs (Telnet/FTP)">Raw Logs (Telnet & FTP)</option>
              </select>
            </div>

            {/* Time Range */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-zinc-300 mb-1.5">Time Horizon</label>
                <select
                  value={range}
                  onChange={(e) => setRange(e.target.value)}
                  className="w-full rounded-xl border border-zinc-700/80 bg-zinc-900/90 px-3.5 py-2.5 text-zinc-200 focus:outline-none focus:border-sky-500/60"
                >
                  <option value="Last 24 Hours">Last 24 Hours</option>
                  <option value="Last 7 Days">Last 7 Days</option>
                  <option value="Last 30 Days">Last 30 Days</option>
                  <option value="Custom Range">Custom Range (30-90 Days)</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-zinc-300 mb-1.5">Package Format</label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full rounded-xl border border-zinc-700/80 bg-zinc-900/90 px-3.5 py-2.5 text-zinc-200 focus:outline-none focus:border-sky-500/60"
                >
                  <option value="GZ Archive (.tar.gz)">GZ Compressed Archive (.tar.gz)</option>
                  <option value="PCAP (.pcap)">Wireshark PCAP (.pcap)</option>
                  <option value="JSON (Lines)">JSON Lines (.jsonl)</option>
                  <option value="CSV Spreadsheet">CSV Spreadsheet (.csv)</option>
                </select>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block font-medium text-zinc-300 mb-1.5">
                Research Notes / Reference (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Q4 threat intelligence investigation"
                className="w-full rounded-xl border border-zinc-700/80 bg-zinc-900/90 px-3.5 py-2 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-sky-500/60"
              />
            </div>

            {/* Quota Notice */}
            <div className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-3 text-[11px] text-zinc-400">
              <span className="text-sky-300 font-semibold">Tenant Quota:</span> This download will
              use approximately <strong className="text-white">12.4 GB</strong> of your remaining{" "}
              <strong className="text-white">3.18 TB</strong> monthly quota.
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-zinc-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-white shadow-md shadow-sky-500/20 transition-all cursor-pointer"
              >
                Submit Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
