"use client";

import { useState } from "react";

type Device = "desktop" | "mobile";

export default function PreviewFrame() {
  const [device, setDevice] = useState<Device>("desktop");
  const [nonce, setNonce] = useState(0);

  const src = `/?adminPreview=${nonce}`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      {/* Toolbar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            onClick={() => setDevice("desktop")}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
              device === "desktop"
                ? "bg-navy-deep text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Desktop
          </button>
          <button
            type="button"
            onClick={() => setDevice("mobile")}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
              device === "mobile"
                ? "bg-navy-deep text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Mobile
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setNonce((n) => n + 1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6" />
            </svg>
            Refresh
          </button>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-deep px-3 py-1.5 text-sm font-medium text-white transition hover:opacity-90"
          >
            Open in new tab ↗
          </a>
        </div>
      </div>

      {/* Frame */}
      <div className="flex justify-center rounded-xl bg-slate-100 p-3">
        <div
          className={`transition-all ${
            device === "mobile" ? "w-[390px] max-w-full" : "w-full"
          }`}
        >
          <iframe
            key={`${device}-${nonce}`}
            src={src}
            title="Website preview"
            className="h-[72vh] w-full rounded-lg border border-slate-300 bg-white shadow-sm"
          />
        </div>
      </div>
    </div>
  );
}
