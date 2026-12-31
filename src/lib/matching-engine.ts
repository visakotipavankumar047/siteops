import type { GermanLocation, SubcontractorRecord } from "@/data/subcontractors";
import type { ProjectRecord, WorkforceRequirement } from "@/data/projects";

export type PipelineStatus =
  | "Suggested"
  | "Shortlisted"
  | "Contacted"
  | "Confirmed"
  | "Assigned";

export const PIPELINE_STAGES: PipelineStatus[] = [
  "Suggested",
  "Shortlisted",
  "Contacted",
  "Confirmed",
  "Assigned",
];

// Approximate straight-line distance matrix (km) between German construction markets
const CITY_DISTANCES: Record<GermanLocation, Record<GermanLocation, number>> = {
  Munich: { Munich: 0, Berlin: 504, Hamburg: 612, Frankfurt: 304, Stuttgart: 190, Cologne: 456 },
  Berlin: { Munich: 504, Berlin: 0, Hamburg: 255, Frankfurt: 423, Stuttgart: 511, Cologne: 477 },
  Hamburg: { Munich: 612, Berlin: 255, Hamburg: 0, Frankfurt: 393, Stuttgart: 534, Cologne: 356 },
  Frankfurt: { Munich: 304, Berlin: 423, Hamburg: 393, Frankfurt: 0, Stuttgart: 152, Cologne: 152 },
  Stuttgart: { Munich: 190, Berlin: 511, Hamburg: 534, Frankfurt: 152, Stuttgart: 0, Cologne: 288 },
  Cologne: { Munich: 456, Berlin: 477, Hamburg: 356, Frankfurt: 152, Stuttgart: 288, Cologne: 0 },
};

export interface ScoreBreakdown {
  trade: number; // 0..100
  availability: number; // 0..100
  location: number; // 0..100
  compliance: number; // 0..100
  experience: number; // 0..100
}

export interface MatchCandidate {
  record: SubcontractorRecord;
  distanceKm: number;
  score: number; // 0..100 weighted total
  breakdown: ScoreBreakdown;
  eligible: boolean;
  reasons: string[];
  limitations: string[];
}

export interface MatchFilterOptions {
  maxDistanceKm: number;
  minWorkers: number;
  minRating: number;
  minExperience: number;
  verifiedOnly: boolean;
  requireValidCert: boolean;
}

export function getCityDistanceKm(a: GermanLocation, b: GermanLocation): number {
  return CITY_DISTANCES[a]?.[b] ?? 400;
}

export function scoreCandidatesForRequirement(
  subcontractors: SubcontractorRecord[],
  project: ProjectRecord,
  requirement: WorkforceRequirement,
  options: MatchFilterOptions
): { candidates: MatchCandidate[]; excludedCount: number; durationMs: number } {
  const start = typeof performance !== "undefined" ? performance.now() : 0;
  const remaining = Math.max(0, requirement.required - requirement.assigned);
  const candidates: MatchCandidate[] = [];
  let excludedCount = 0;

  for (let i = 0; i < subcontractors.length; i++) {
    const s = subcontractors[i];

    // Mandatory eligibility gates
    if (s.verificationStatus === "Rejected") {
      excludedCount++;
      continue;
    }
    if (options.verifiedOnly && s.verificationStatus !== "Verified") {
      excludedCount++;
      continue;
    }
    if (options.requireValidCert && s.complianceStatus === "Expired") {
      excludedCount++;
      continue;
    }
    if (s.availableWorkers <= 0 || s.availableWorkers < options.minWorkers) {
      excludedCount++;
      continue;
    }
    if (s.rating < options.minRating || s.yearsExperience < options.minExperience) {
      excludedCount++;
      continue;
    }

    const distanceKm = getCityDistanceKm(project.location, s.location);
    if (distanceKm > options.maxDistanceKm) {
      excludedCount++;
      continue;
    }

    // Trade filter (exact match required for top tier; otherwise excluded for clean precision)
    if (s.trade !== requirement.trade) {
      excludedCount++;
      continue;
    }

    // Check required certification presence
    const hasRequiredCert = s.certifications.includes(requirement.certification);
    if (options.requireValidCert && !hasRequiredCert) {
      excludedCount++;
      continue;
    }

    // Normalized component scores (0..100)
    const tradeScore = 100;
    const needed = Math.max(remaining, 1);
    const availabilityScore = Math.min(100, Math.round((s.availableWorkers / needed) * 100));
    const locationScore = Math.max(0, Math.round(100 - (distanceKm / 650) * 100));
    const complianceScore =
      s.complianceStatus === "Compliant"
        ? hasRequiredCert
          ? 100
          : 82
        : s.complianceStatus === "Expiring soon"
          ? 68
          : 35;
    const experienceScore = Math.min(
      100,
      Math.round((s.yearsExperience / Math.max(requirement.minExperience * 2, 10)) * 100)
    );

    // Weighted total: 30% trade, 25% availability, 20% location, 15% compliance, 10% experience
    const score = Math.round(
      tradeScore * 0.3 +
        availabilityScore * 0.25 +
        locationScore * 0.2 +
        complianceScore * 0.15 +
        experienceScore * 0.1
    );

    const reasons: string[] = [];
    if (distanceKm === 0) reasons.push(`Local to ${project.location}`);
    else if (distanceKm <= 200) reasons.push(`${distanceKm} km from site`);
    if (s.availableWorkers >= remaining && remaining > 0)
      reasons.push(`Covers full ${remaining}-worker gap`);
    if (hasRequiredCert && s.complianceStatus === "Compliant")
      reasons.push(`Holds ${requirement.certification}`);
    if (s.yearsExperience >= requirement.minExperience + 5)
      reasons.push(`${s.yearsExperience} yrs relevant experience`);

    const limitations: string[] = [];
    if (s.availableWorkers < remaining)
      limitations.push(`Short by ${remaining - s.availableWorkers} workers`);
    if (s.complianceStatus === "Expiring soon")
      limitations.push("Certification expiring soon");
    if (s.complianceStatus === "Missing documents")
      limitations.push("Pending compliance documents");
    if (s.availabilityDate > requirement.requiredDate)
      limitations.push(`Available from ${s.availabilityDate} (after target)`);
    if (distanceKm > 300) limitations.push(`Mobilization distance ${distanceKm} km`);

    candidates.push({
      record: s,
      distanceKm,
      score,
      breakdown: {
        trade: tradeScore,
        availability: availabilityScore,
        location: locationScore,
        compliance: complianceScore,
        experience: experienceScore,
      },
      eligible: true,
      reasons,
      limitations,
    });
  }

  candidates.sort((a, b) => b.score - a.score);
  const durationMs =
    typeof performance !== "undefined"
      ? Math.round((performance.now() - start) * 10) / 10
      : 0;

  return { candidates, excludedCount, durationMs };
}
