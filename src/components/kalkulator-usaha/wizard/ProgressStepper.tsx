"use client";

import * as React from "react";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

export type StepKey = "step1" | "step2" | "step3" | "step4" | "step5";

const STEPS: StepKey[] = ["step1", "step2", "step3", "step4", "step5"];
const STEP_LABELS: Record<StepKey, string> = {
  step1: "Identitas",
  step2: "Modal Awal",
  step3: "Biaya Bulanan",
  step4: "HPP",
  step5: "Harga & Target",
};

export function ProgressStepper({
  step,
  setStep,
  disabledSteps = [],
}: {
  step: StepKey;
  setStep: React.Dispatch<React.SetStateAction<StepKey>>;
  disabledSteps?: StepKey[];
}) {
  const stepIndex = React.useMemo(() => STEPS.indexOf(step), [step]);
  const progressVal = ((stepIndex + 1) / STEPS.length) * 100;

  return (
    <div className="w-full mt-6 space-y-4">
      {/* Info langkah */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-muted-foreground">
        <span className="text-[11px] sm:text-sm">
          Langkah <strong>{stepIndex + 1}</strong> dari{" "}
          <strong>{STEPS.length}</strong>
        </span>
        <span className="mt-1 sm:mt-0 text-sm sm:text-base text-foreground font-semibold tracking-tight">
          {STEP_LABELS[step]}
        </span>
      </div>

      {/* Progress bar */}
      <Progress
        value={progressVal}
        className="h-2 sm:h-2.5 rounded-full bg-muted transition-all duration-300"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressVal}
        aria-label={`Progres langkah ${stepIndex + 1} dari ${STEPS.length}`}
      />

      {/* Step indicator */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[10px] sm:text-xs font-medium">
        {STEPS.map((key, idx) => {
          const isCurrent = key === step;
          const disabled = disabledSteps.includes(key);

          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                if (disabled && key === "step5") {
                  toast.warning(
                    "📦 Isi jumlah produk per batch di langkah HPP sebelum lanjut ke Harga & Target."
                  );
                  return;
                }
                setStep(key);
              }}
              aria-current={isCurrent ? "step" : undefined}
              aria-label={`Langkah ${idx + 1}: ${STEP_LABELS[key]}`}
              disabled={disabled && key !== "step5"}
              className={[
                "truncate rounded-md px-2 py-1.5 transition-all duration-200 text-center border",
                isCurrent
                  ? "bg-primary text-primary-foreground border-primary shadow-sm font-semibold"
                  : "border-muted-foreground/30 text-foreground hover:bg-primary/5",
                disabled && key === "step5" && "cursor-pointer opacity-80",
                disabled && key !== "step5" && "opacity-40 cursor-not-allowed",
              ].join(" ")}
            >
              {idx + 1}. {STEP_LABELS[key]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
