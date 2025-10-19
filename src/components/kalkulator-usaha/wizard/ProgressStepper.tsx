"use client";

import * as React from "react";
import { Progress } from "@/components/ui/progress";

export type StepKey = "step1" | "step2" | "step3" | "step4" | "step5";

const STEPS: StepKey[] = ["step1", "step2", "step3", "step4", "step5"];
const STEP_LABELS: Record<StepKey, string> = {
  step1: "Identitas Usaha",
  step2: "Modal Awal",
  step3: "Biaya Operasional",
  step4: "Biaya Produksi (HPP)",
  step5: "Harga & Target",
};

export function ProgressStepper({
  step,
  setStep,
}: {
  step: StepKey;
  setStep: React.Dispatch<React.SetStateAction<StepKey>>;
}) {
  const stepIndex = React.useMemo(() => STEPS.indexOf(step), [step]);
  const progressVal = ((stepIndex + 1) / STEPS.length) * 100;

  return (
    <div className="mt-6 w-full">
      {/* Info langkah */}
      <div className="mb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between text-muted-foreground">
        <span className="text-[11px] sm:text-sm font-medium">
          Langkah {stepIndex + 1} dari {STEPS.length}
        </span>
        <span className="mt-1 sm:mt-0 text-sm sm:text-base text-primary font-semibold tracking-tight">
          {STEP_LABELS[step]}
        </span>
      </div>

      {/* Progress bar */}
      <Progress
        value={progressVal}
        className="h-2 sm:h-3 rounded-full bg-muted transition-all duration-300"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressVal}
        aria-label={`Progres langkah ${stepIndex + 1} dari ${STEPS.length}`}
      />

      {/* Step indicator bawah */}
      <nav
        className="mt-4 grid grid-flow-col auto-cols-fr gap-1 text-[10px] sm:text-xs text-muted-foreground font-medium"
        aria-label="Langkah wizard"
      >
        {STEPS.map((key, idx) => {
          const isCurrent = idx === stepIndex;
          const isPast = idx < stepIndex;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                if (!isPast && !isCurrent) return; // prevent future steps
                setStep(key);
                try {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } catch {}
              }}
              aria-current={isCurrent ? "step" : undefined}
              aria-label={`Langkah ${idx + 1}: ${STEP_LABELS[key]}`}
              className={[
                "min-w-0 truncate rounded-md px-1.5 sm:px-2 py-1 transition",
                isCurrent
                  ? "text-primary font-semibold bg-background shadow-sm"
                  : isPast
                  ? "hover:text-primary cursor-pointer"
                  : "opacity-50 cursor-not-allowed",
              ].join(" ")}
              disabled={!isPast && !isCurrent}
              title={STEP_LABELS[key]}
            >
              <span className="truncate">
                {idx + 1}. {STEP_LABELS[key].split(" ")[0]}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
