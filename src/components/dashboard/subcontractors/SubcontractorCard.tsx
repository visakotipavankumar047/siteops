import { MapPin, Star } from "lucide-react";
import type { SubcontractorRecord } from "@/data/subcontractors";
import { VerificationStatus, AvailabilityStatus } from "./StatusBadges";

interface SubcontractorCardProps {
  record: SubcontractorRecord;
  onView: (record: SubcontractorRecord) => void;
}

export function SubcontractorCard({ record, onView }: SubcontractorCardProps) {
  return (
    <article className="border border-site-rule bg-site-white p-4 flex flex-col justify-between transition-colors hover:border-site-forest/60">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-site-ivory-warm border border-site-rule text-xs font-semibold text-site-forest">
              {record.initials}
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-site-ink truncate">
                {record.companyName}
              </h3>
              <p className="text-xs text-site-ink-muted truncate">{record.trade}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-xs text-site-ink shrink-0">
            <Star className="h-3 w-3 fill-site-forest text-site-forest" />
            {record.rating.toFixed(1)}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <VerificationStatus state={record.verificationStatus} />
          <AvailabilityStatus state={record.availabilityStatus} />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-site-rule pt-3 text-xs">
          <div>
            <p className="text-[11px] text-site-ink-muted">Location</p>
            <p className="mt-0.5 font-medium text-site-ink inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 text-site-ink-muted" />
              {record.location}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-site-ink-muted">Available</p>
            <p className="mt-0.5 font-mono font-medium text-site-forest">
              {record.availableWorkers} / {record.workforceSize}
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onView(record)}
        className="mt-4 w-full border border-site-rule bg-site-ivory py-2 text-xs font-medium text-site-ink hover:border-site-forest hover:text-site-forest transition-colors cursor-pointer"
      >
        View Profile
      </button>
    </article>
  );
}
