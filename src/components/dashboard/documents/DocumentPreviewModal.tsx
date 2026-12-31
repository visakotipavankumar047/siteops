"use client";

import { useEffect, useState } from "react";
import { X, ZoomIn, ZoomOut, RotateCw, Check, FileText } from "lucide-react";
import type { DocVerification, DocumentRecord } from "@/data/documents";

interface DocumentPreviewModalProps {
  doc: DocumentRecord | null;
  onClose: () => void;
  onUpdateStatus: (docId: string, status: DocVerification, reason?: string) => void;
}

export function DocumentPreviewModal({
  doc,
  onClose,
  onUpdateStatus,
}: DocumentPreviewModalProps) {
  const [zoom, setZoom] = useState(1);
  const [rotate, setRotate] = useState(0);
  const [rejectReason, setRejectReason] = useState("");
  const [showReject, setShowReject] = useState(false);

  useEffect(() => {
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Inspect ${doc.fileName}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-site-ink/50 backdrop-blur-[1px]"
      />
      <div className="relative z-10 flex h-[86svh] w-full max-w-5xl flex-col border border-site-rule bg-site-white overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-site-rule px-5 py-3 bg-site-ivory">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-site-ink truncate">{doc.fileName}</p>
            <p className="font-mono text-[10px] text-site-ink-muted">
              {doc.id} · {doc.fileSize} · Synthetic sample preview
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, z - 0.15))}
              aria-label="Zoom out"
              className="border border-site-rule bg-site-white p-1.5 cursor-pointer"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="font-mono text-[11px] w-11 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.6, z + 0.15))}
              aria-label="Zoom in"
              className="border border-site-rule bg-site-white p-1.5 cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setRotate((r) => (r + 90) % 360)}
              aria-label="Rotate preview"
              className="border border-site-rule bg-site-white p-1.5 cursor-pointer ml-1"
            >
              <RotateCw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="p-1.5 text-site-ink-muted hover:text-site-ink cursor-pointer ml-2"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Split preview body */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12">
          {/* Center synthetic document sheet */}
          <div className="lg:col-span-8 bg-site-ivory-warm p-6 overflow-auto flex items-center justify-center">
            <div
              className="border border-site-rule bg-site-white w-full max-w-md aspect-[3/4] p-8 flex flex-col justify-between transition-transform duration-200"
              style={{ transform: `scale(${zoom}) rotate(${rotate}deg)` }}
            >
              <div>
                <div className="flex items-center gap-2 text-site-forest border-b border-site-rule pb-3 mb-5">
                  <FileText className="h-5 w-5" />
                  <span className="text-xs font-semibold">{doc.category}</span>
                </div>
                <h3 className="text-lg font-medium text-site-ink leading-snug">
                  {doc.companyName}
                </h3>
                <p className="mt-1 text-xs text-site-ink-muted">
                  Reference {doc.id} · Project: {doc.projectName}
                </p>
                <div className="mt-6 space-y-2 border-t border-site-rule pt-4 text-xs text-site-ink-muted">
                  <p>Status: {doc.status}</p>
                  <p>Issued: {doc.uploadDate}</p>
                  <p>Expires: {doc.expirationDate}</p>
                  <p>Uploaded by: {doc.uploadedBy}</p>
                </div>
              </div>

              <p className="border-t border-site-rule pt-3 font-mono text-[10px] text-site-ink-muted">
                Synthetic demonstration document placeholder — no external file loaded.
              </p>
            </div>
          </div>

          {/* Right metadata & version history */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-site-rule p-5 overflow-y-auto space-y-5 text-xs">
            <div className="space-y-2">
              <p className="font-semibold text-site-ink">Metadata</p>
              <p className="text-site-ink-muted">Company: {doc.companyName}</p>
              <p className="text-site-ink-muted">Project: {doc.projectName}</p>
              <p className="text-site-ink-muted">Category: {doc.category}</p>
              <p className="text-site-ink-muted">Folder: {doc.folder}</p>
              <p className="text-site-ink-muted">Expires: {doc.expirationDate}</p>
            </div>

            <div className="border-t border-site-rule pt-4 space-y-2">
              <p className="font-semibold text-site-ink">Verification</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onUpdateStatus(doc.id, "Verified")}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-site-forest px-3 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Approve</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowReject((v) => !v)}
                  className="flex-1 border border-site-danger/40 px-3 py-2 text-xs font-medium text-site-danger hover:bg-site-danger-soft cursor-pointer"
                >
                  Reject
                </button>
              </div>
              {showReject && (
                <div className="pt-2 space-y-2">
                  <input
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder="Reason for rejection"
                    className="h-8 w-full border border-site-rule bg-site-ivory px-2.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!rejectReason.trim()) return;
                      onUpdateStatus(doc.id, "Rejected", rejectReason.trim());
                      setShowReject(false);
                      setRejectReason("");
                    }}
                    className="w-full bg-site-danger px-3 py-1.5 text-xs font-medium text-site-ivory cursor-pointer"
                  >
                    Confirm rejection
                  </button>
                </div>
              )}
            </div>

            <div className="border-t border-site-rule pt-4 space-y-2.5">
              <p className="font-semibold text-site-ink">Version history</p>
              {doc.versions.map((v) => (
                <div key={v.version} className="border border-site-rule bg-site-ivory p-2.5">
                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="font-semibold text-site-ink">{v.version}</span>
                    <span className="text-site-ink-muted">{v.uploadedAt}</span>
                  </div>
                  <p className="text-[11px] text-site-ink-muted mt-1">{v.note}</p>
                  <p className="text-[10px] text-site-ink-muted mt-0.5">
                    {v.uploadedBy} · Prev: {v.previousStatus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
