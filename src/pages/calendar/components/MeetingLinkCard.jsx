
import React, { useState } from "react";
import { Video, Copy, Check, Sparkles } from "lucide-react";

export default function MeetingLinkCard() {
  const [copied, setCopied] = useState(false);
  const [meetingUrl, setMeetingUrl] = useState("");

  const handleGenerate = async () => {
    // Generate a random demo meeting ID
    const randomId =
      Math.random().toString(36).substring(2, 5) +
      "-" +
      Math.random().toString(36).substring(2, 6) +
      "-" +
      Math.random().toString(36).substring(2, 5);

    // Create a demo link, not a real Google Meet link
    const url = `https://flowlytics-demo.example/meeting/${randomId}`;

    setMeetingUrl(url);
    setCopied(false);

    // Copy the generated link
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch (error) {
      setCopied(false);
      console.error("Failed to copy meeting link:", error);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#0F172A] p-5 text-white shadow-lg shadow-blue-950/20">
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-blue-400/20 blur-xl" />

      {/* Top Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md shadow-xs border border-white/10">
          <Video size={20} className="text-white" />
        </div>
        <div>
          <h4 className="text-sm font-bold tracking-tight text-white">
            Meeting Link
          </h4>
          <p className="text-xs text-blue-100/80">
            Add Google Meet / Zoom Link
          </p>
        </div>
      </div>

      {/* Generated link display if available */}
      {meetingUrl && (
        <div className="mt-3.5 flex items-center justify-between rounded-xl bg-black/25 px-3 py-2 text-xs backdrop-blur-sm border border-white/10">
          <span className="truncate font-mono text-[11px] text-blue-100">
            {meetingUrl}
          </span>
          <span className="text-[10px] text-blue-200 font-semibold shrink-0 ml-2">
            {copied ? "Copied!" : "Demo Link"}
          </span>
        </div>
      )}

      {/* Generate Button */}
      <button
        type="button"
        onClick={handleGenerate}
        className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white/95 py-2.5 text-xs font-bold text-blue-900 shadow-md backdrop-blur-sm transition-all hover:bg-white active:scale-98"
      >
        {copied ? (
          <>
            <Check size={15} className="text-emerald-600" />
            <span>Link Copied to Clipboard</span>
          </>
        ) : (
          <>
            <Sparkles size={15} className="text-blue-600" />
            <span>{meetingUrl ? "Generate New Link" : "Generate"}</span>
          </>
        )}
      </button>
    </div>
  );
}
