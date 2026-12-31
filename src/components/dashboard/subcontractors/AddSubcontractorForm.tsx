"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { X } from "lucide-react";
import { FilterSelect } from "@/components/ui/FilterSelect";
import {
  GERMAN_LOCATIONS,
  TRADE_TYPES,
  VERIFICATION_STATES,
  type GermanLocation,
  type SubcontractorRecord,
  type TradeType,
  type VerificationState,
} from "@/data/subcontractors";

const addSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  registrationNumber: z.string().min(3, "Registration number is required"),
  trade: z.string().min(1),
  yearsExperience: z.number().min(0).max(100),
  contactPerson: z.string().min(2, "Contact person is required"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(5, "Phone number is required"),
  location: z.string().min(1),
  availableWorkers: z.number().min(1, "At least 1 worker required"),
  availabilityDate: z.string().min(1, "Select availability date"),
  verificationStatus: z.string().min(1),
});

type AddFormValues = z.infer<typeof addSchema>;

interface AddSubcontractorFormProps {
  open: boolean;
  onClose: () => void;
  onAdd: (record: SubcontractorRecord) => void;
}

export function AddSubcontractorForm({
  open,
  onClose,
  onAdd,
}: AddSubcontractorFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    setError,
    reset,
    formState: { errors },
  } = useForm<AddFormValues>({
    defaultValues: {
      companyName: "",
      registrationNumber: "HRB-",
      trade: "Electrical",
      yearsExperience: 5,
      contactPerson: "",
      email: "",
      phone: "+49 ",
      location: "Munich",
      availableWorkers: 8,
      availabilityDate: "2027-02-01",
      verificationStatus: "Pending review",
    },
  });

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const tradeVal = watch("trade");
  const locationVal = watch("location");
  const verifyVal = watch("verificationStatus");

  const onSubmit = (values: AddFormValues) => {
    const parsed = addSchema.safeParse({
      ...values,
      yearsExperience: Number(values.yearsExperience),
      availableWorkers: Number(values.availableWorkers),
    });

    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof AddFormValues;
        if (field) {
          setError(field, { message: issue.message });
        }
      });
      return;
    }

    const d = parsed.data;
    const initials = d.companyName
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");

    const newRecord: SubcontractorRecord = {
      id: `sub-new-${Date.now().toString().slice(-4)}`,
      registrationNumber: d.registrationNumber,
      companyName: d.companyName,
      initials: initials || "SC",
      trade: d.trade as TradeType,
      location: d.location as GermanLocation,
      region: "Germany",
      contactPerson: d.contactPerson,
      email: d.email,
      phone: d.phone,
      workforceSize: Math.max(d.availableWorkers, d.availableWorkers + 4),
      availableWorkers: d.availableWorkers,
      companySize:
        d.availableWorkers <= 15
          ? "Small (1–15)"
          : d.availableWorkers <= 50
            ? "Mid (16–50)"
            : "Large (50+)",
      yearsExperience: d.yearsExperience,
      verificationStatus: d.verificationStatus as VerificationState,
      availabilityStatus: "Available",
      complianceStatus: "Compliant",
      activeProjects: 0,
      projectNames: [],
      rating: 4.5,
      lastActivityDays: 0,
      lastActivityLabel: "Just now",
      availabilityDate: d.availabilityDate,
      registrationDate: "2026-12-31",
      certifications: ["General Liability Policy", "Trade Chamber License"],
      tags: ["New"],
    };

    onAdd(newRecord);
    reset();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-sub-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-site-ink/40 backdrop-blur-[1px]"
      />
      <div className="relative z-10 w-full max-w-2xl max-h-[90svh] overflow-y-auto border border-site-rule bg-site-white">
        <div className="flex items-center justify-between border-b border-site-rule px-6 py-4">
          <div>
            <h2 id="add-sub-title" className="text-base font-semibold text-site-ink">
              Add subcontractor
            </h2>
            <p className="text-xs text-site-ink-muted mt-0.5">
              Validated frontend record appended directly to the directory.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="p-1.5 text-site-ink-muted hover:text-site-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <fieldset className="space-y-4">
            <legend className="text-xs font-semibold text-site-forest mb-2">
              Company Information
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="f-company" className="block text-xs font-medium text-site-ink mb-1">
                  Company name
                </label>
                <input
                  id="f-company"
                  {...register("companyName")}
                  className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                />
                {errors.companyName && (
                  <p className="mt-1 text-[11px] text-site-danger">{errors.companyName.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="f-reg" className="block text-xs font-medium text-site-ink mb-1">
                  Registration number
                </label>
                <input
                  id="f-reg"
                  {...register("registrationNumber")}
                  className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                />
                {errors.registrationNumber && (
                  <p className="mt-1 text-[11px] text-site-danger">{errors.registrationNumber.message}</p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <FilterSelect
                label="Trade"
                value={tradeVal}
                minWidthClass="min-w-40"
                options={TRADE_TYPES.map((t) => ({ value: t, label: t }))}
                onChange={(v) => setValue("trade", v)}
              />
              <div>
                <label htmlFor="f-exp" className="block text-xs font-medium text-site-ink mb-1">
                  Years experience
                </label>
                <input
                  id="f-exp"
                  type="number"
                  {...register("yearsExperience", { valueAsNumber: true })}
                  className="h-9 w-28 border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="space-y-4 border-t border-site-rule pt-5">
            <legend className="text-xs font-semibold text-site-forest mb-2">
              Contact Details
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="f-contact" className="block text-xs font-medium text-site-ink mb-1">
                  Contact person
                </label>
                <input
                  id="f-contact"
                  {...register("contactPerson")}
                  className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                />
                {errors.contactPerson && (
                  <p className="mt-1 text-[11px] text-site-danger">{errors.contactPerson.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="f-email" className="block text-xs font-medium text-site-ink mb-1">
                  Email
                </label>
                <input
                  id="f-email"
                  type="email"
                  {...register("email")}
                  placeholder="ops@company.example.invalid"
                  className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                />
                {errors.email && (
                  <p className="mt-1 text-[11px] text-site-danger">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="f-phone" className="block text-xs font-medium text-site-ink mb-1">
                  Phone
                </label>
                <input
                  id="f-phone"
                  {...register("phone")}
                  className="h-9 w-full border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                />
                {errors.phone && (
                  <p className="mt-1 text-[11px] text-site-danger">{errors.phone.message}</p>
                )}
              </div>
            </div>
          </fieldset>

          <fieldset className="space-y-4 border-t border-site-rule pt-5">
            <legend className="text-xs font-semibold text-site-forest mb-2">
              Operations &amp; Compliance
            </legend>
            <div className="flex flex-wrap items-end gap-4">
              <FilterSelect
                label="Location"
                value={locationVal}
                minWidthClass="min-w-36"
                options={GERMAN_LOCATIONS.map((c) => ({ value: c, label: c }))}
                onChange={(v) => setValue("location", v)}
              />
              <FilterSelect
                label="Status"
                value={verifyVal}
                minWidthClass="min-w-44"
                options={VERIFICATION_STATES.map((s) => ({ value: s, label: s }))}
                onChange={(v) => setValue("verificationStatus", v)}
              />
              <div>
                <label htmlFor="f-workers" className="block text-xs font-medium text-site-ink mb-1">
                  Available workers
                </label>
                <input
                  id="f-workers"
                  type="number"
                  min={1}
                  {...register("availableWorkers", { valueAsNumber: true })}
                  className="h-9 w-28 border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                />
                {errors.availableWorkers && (
                  <p className="mt-1 text-[11px] text-site-danger">{errors.availableWorkers.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="f-date" className="block text-xs font-medium text-site-ink mb-1">
                  Available date
                </label>
                <input
                  id="f-date"
                  type="date"
                  {...register("availabilityDate")}
                  className="h-9 border border-site-rule bg-site-ivory px-3 text-xs text-site-ink"
                />
              </div>
            </div>
          </fieldset>

          <div className="flex items-center justify-end gap-2.5 border-t border-site-rule pt-4">
            <button
              type="button"
              onClick={onClose}
              className="border border-site-rule px-4 py-2 text-xs font-medium text-site-ink hover:bg-site-ivory cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-site-forest px-5 py-2 text-xs font-medium text-site-ivory hover:bg-site-forest-deep cursor-pointer"
            >
              Add subcontractor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
