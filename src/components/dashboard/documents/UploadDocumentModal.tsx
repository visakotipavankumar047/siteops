"use client";

import { useEffect, useState } from "react";
import { Upload, X } from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import {
  DOCUMENT_CATEGORIES,
  type DocumentCategory,
  type DocumentRecord,
} from "@/data/documents";

interface UploadDocumentModalProps {
  open: boolean;
  onClose: () => void;
  onUpload: (doc: DocumentRecord) => void;
}

export function UploadDocumentModal({
  open,
  onClose,
  onUpload,
}: UploadDocumentModalProps) {
  const [fileName, setFileName] = useState("liability-renewal-2027.pdf");
  const [category, setCategory] = useState<DocumentCategory>("Insurance");
  const [company, setCompany] = useState("Nordic Timber Systems");
  const [project, setProject] = useState("Spree Timber Forum");
  const [expiration, setExpiration] = useState("2027-12-31");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProgress(40);
    window.setTimeout(() => setProgress(100), 220);
    window.setTimeout(() => {
      const id = `DOC-${Date.now().toString().slice(-4)}`;
      onUpload({
        id,
        fileName: fileName.trim() || "uploaded-sample.pdf",
        fileType: fileName.toLowerCase().endsWith(".png") ? "PNG" : "PDF",
        fileSize: "1.4 MB",
        category,
        folder: "Active Review",
        companyName: company.trim() || "Nordic Timber Systems",
        projectName: project.trim() || "Spree Timber Forum",
        uploadedBy: "Elena Hartman",
        uploadDate: "2026-12-31",
        expirationDate: expiration,
        lastModified: "2026-12-31",
        status: "Pending review",
        notes: "Simulated local upload — no external storage used.",
        versions: [
          {
            version: "v1.0",
            uploadedAt: "2026-12-31",
            uploadedBy: "Elena Hartman",
            note: "Initial simulated upload",
            previousStatus: "Pending review",
          },
        ],
      });
      setProgress(0);
      onClose();
    }, 450);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-doc-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-site-ink/40 backdrop-blur-[1px]"
      />
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md border border-site-rule bg-site-white p-6 space-y-4"
      >
        <div className="flex items-center justify-between border-b border-site-rule pb-3">
          <div>
            <h2 id="upload-doc-title" className="text-sm font-semibold text-site-ink">
              Upload document
            </h2>
            <p className="text-[11px] text-site-ink-muted">
              Simulated local upload — files stay in browser session only.
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1 text-site-ink-muted cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>

        <label className="flex flex-col items-center justify-center gap-2 border border-dashed border-site-forest/40 bg-site-ivory p-6 text-xs text-site-ink-muted cursor-pointer hover:border-site-forest">
          <Upload className="h-5 w-5 text-site-forest" />
          <span>Choose PDF/PNG or edit sample filename below</span>
          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setFileName(file.name);
            }}
          />
        </label>

        <div>
          <label htmlFor="ud-name" className="block text-xs font-medium text-site-ink mb-1">
            File name
          </label>
          <input
            id="ud-name"
            required
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs"
          />
        </div>

        <FilterSelect
          label="Category"
          value={category}
          minWidthClass="w-full"
          options={DOCUMENT_CATEGORIES.map((c) => ({ value: c, label: c }))}
          onChange={(v) => setCategory(v as DocumentCategory)}
        />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="ud-comp" className="block text-xs font-medium text-site-ink mb-1">
              Subcontractor
            </label>
            <input
              id="ud-comp"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="h-9 w-full border border-site-rule bg-site-ivory px-2.5 text-xs"
            />
          </div>
          <div>
            <label htmlFor="ud-exp" className="block text-xs font-medium text-site-ink mb-1">
              Expiration
            </label>
            <input
              id="ud-exp"
              type="date"
              value={expiration}
              onChange={(e) => setExpiration(e.target.value)}
              className="h-9 w-full border border-site-rule bg-site-ivory px-2.5 text-xs"
            />
          </div>
        </div>

        <div>
          <label htmlFor="ud-proj" className="block text-xs font-medium text-site-ink mb-1">
            Project
          </label>
          <input
            id="ud-proj"
            value={project}
            onChange={(e) => setProject(e.target.value)}
            className="h-9 w-full border border-site-rule bg-site-ivory px-2.5 text-xs"
          />
        </div>

        {progress > 0 && (
          <div className="h-1.5 w-full bg-site-ivory-warm border border-site-rule">
            <div
              className="h-full bg-site-forest transition-[width] duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        <div className="flex justify-end gap-2 border-t border-site-rule pt-3">
          <button type="button" onClick={onClose} className="border border-site-rule px-4 py-2 text-xs cursor-pointer">
            Cancel
          </button>
          <button type="submit" className="bg-site-forest px-4 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer">
            Upload
          </button>
        </div>
      </form>
    </div>
  );
}
