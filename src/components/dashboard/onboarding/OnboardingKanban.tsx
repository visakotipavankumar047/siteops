"use client";

import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  useDraggable,
  useDroppable,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { AlertTriangle, Clock, MapPin } from "lucide-react";
import {
  ONBOARDING_STAGES,
  getDocumentCompletion,
  type OnboardingApplication,
  type OnboardingStage,
} from "@/data/onboarding";

interface OnboardingKanbanProps {
  grouped: Record<OnboardingStage, OnboardingApplication[]>;
  onSelect: (app: OnboardingApplication) => void;
  onMoveStage: (appId: string, target: OnboardingStage) => void;
}

const COLUMN_CAP = 20;

function KanbanCard({
  app,
  onSelect,
  overlay = false,
}: {
  app: OnboardingApplication;
  onSelect?: (app: OnboardingApplication) => void;
  overlay?: boolean;
}) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: app.id,
    data: { app },
  });

  const docPct = getDocumentCompletion(app);

  return (
    <div
      ref={overlay ? undefined : setNodeRef}
      {...(overlay ? {} : listeners)}
      {...(overlay ? {} : attributes)}
      onClick={() => !overlay && onSelect?.(app)}
      className={`border bg-site-white p-3 transition-colors cursor-grab active:cursor-grabbing ${
        overlay
          ? "border-site-forest shadow-[0_12px_28px_rgba(23,28,25,0.16)] w-68"
          : isDragging
            ? "opacity-40 border-site-forest"
            : "border-site-rule hover:border-site-forest/60"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-site-ivory-warm border border-site-rule text-[10px] font-semibold text-site-forest">
            {app.initials}
          </span>
          <p className="text-xs font-semibold text-site-ink truncate">
            {app.companyName}
          </p>
        </div>
        <span
          className={`text-[10px] font-medium shrink-0 ${
            app.priority === "High"
              ? "text-site-danger"
              : "text-site-ink-muted"
          }`}
        >
          {app.priority}
        </span>
      </div>

      <p className="mt-2 text-[11px] text-site-ink-muted truncate">
        {app.trade}
      </p>

      <div className="mt-2 flex items-center justify-between text-[10px] text-site-ink-muted">
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3 w-3" />
          {app.location}
        </span>
        <span className="inline-flex items-center gap-1 font-mono">
          <Clock className="h-3 w-3" />
          {app.daysInStage}d
        </span>
      </div>

      <div className="mt-2.5 pt-2 border-t border-site-rule space-y-1.5">
        <div className="flex justify-between text-[10px]">
          <span className="text-site-ink-muted truncate">{app.reviewer}</span>
          <span className="font-mono text-site-forest">{docPct}% docs</span>
        </div>
        <div className="h-1 w-full bg-site-ivory-warm">
          <div
            className="h-full bg-site-forest"
            style={{ width: `${docPct}%` }}
          />
        </div>
      </div>

      {app.complianceWarning && (
        <p className="mt-2 inline-flex items-center gap-1 text-[10px] text-site-danger">
          <AlertTriangle className="h-3 w-3 shrink-0" />
          <span className="truncate">{app.complianceWarning}</span>
        </p>
      )}
    </div>
  );
}

function KanbanColumn({
  stage,
  items,
  onSelect,
}: {
  stage: OnboardingStage;
  items: OnboardingApplication[];
  onSelect: (app: OnboardingApplication) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: stage });
  const visible = items.slice(0, COLUMN_CAP);
  const hiddenCount = Math.max(0, items.length - COLUMN_CAP);

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col w-72 shrink-0 border transition-colors ${
        isOver
          ? "border-site-forest bg-site-sage-soft/45"
          : "border-site-rule bg-site-ivory"
      }`}
    >
      <div className="flex items-center justify-between border-b border-site-rule bg-site-white px-3.5 py-2.5">
        <h2 className="text-xs font-semibold text-site-ink truncate">{stage}</h2>
        <span className="font-mono text-[11px] text-site-ink-muted bg-site-ivory-warm px-1.5 py-0.5">
          {items.length}
        </span>
      </div>

      <div className="p-2.5 space-y-2 max-h-[64svh] overflow-y-auto">
        {visible.map((app) => (
          <KanbanCard key={app.id} app={app} onSelect={onSelect} />
        ))}
        {hiddenCount > 0 && (
          <p className="py-2 text-center font-mono text-[10px] text-site-ink-muted">
            +{hiddenCount} more — use search or List view
          </p>
        )}
        {items.length === 0 && (
          <p className="py-8 text-center text-[11px] text-site-ink-muted">
            Drop application here
          </p>
        )}
      </div>
    </div>
  );
}

export function OnboardingKanban({
  grouped,
  onSelect,
  onMoveStage,
}: OnboardingKanbanProps) {
  const [activeApp, setActiveApp] = useState<OnboardingApplication | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const app = event.active.data.current?.app as OnboardingApplication | undefined;
    if (app) setActiveApp(app);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveApp(null);
    const { active, over } = event;
    if (!over) return;
    const target = over.id as OnboardingStage;
    if (ONBOARDING_STAGES.includes(target)) {
      onMoveStage(String(active.id), target);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-3 overflow-x-auto pb-4">
        {ONBOARDING_STAGES.map((stage) => (
          <KanbanColumn
            key={stage}
            stage={stage}
            items={grouped[stage]}
            onSelect={onSelect}
          />
        ))}
      </div>

      <DragOverlay>
        {activeApp ? <KanbanCard app={activeApp} overlay /> : null}
      </DragOverlay>
    </DndContext>
  );
}
