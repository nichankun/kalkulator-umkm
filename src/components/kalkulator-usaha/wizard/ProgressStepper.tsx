"use client";

import * as React from "react";
import { Progress } from "@/components/ui/progress";

export type StepKey = "step1" | "step2" | "step3" | "step4" | "step5";

const stepLabels: Record<StepKey, string> = {
  step1: "Identitas Usaha",
  step2: "Modal Awal",
  step3: "Biaya Operasional",
  step4: "Biaya Produksi (HPP)",
  step5: "Harga & Target",
};

export function ProgressStepper({
  step,
}: {
  step: StepKey;
  setStep: React.Dispatch<React.SetStateAction<StepKey>>;
}) {
  const steps: StepKey[] = ["step1", "step2", "step3", "step4", "step5"];
  const stepIndex = steps.indexOf(step);
  const progressVal = ((stepIndex + 1) / steps.length) * 100;

  return (
    <div className="mt-6 w-full">
      {/* Info langkah */}
      <div className="mb-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 text-xs sm:text-sm text-muted-foreground">
        <span className="font-medium">
          📍 Langkah {stepIndex + 1} dari {steps.length}
        </span>
        <span className="text-primary font-semibold">
          {stepLabels[step] || ""}
        </span>
      </div>

      {/* Progress bar */}
      <Progress
        value={progressVal}
        className="h-3 rounded-full transition-all duration-300"
      />

      {/* Langkah kecil di bawah progress */}
      <div className="mt-3 flex justify-between text-[10px] sm:text-xs text-muted-foreground font-medium">
        {steps.map((key, idx) => (
          <span
            key={key}
            className={`transition ${
              idx === stepIndex ? "text-primary font-semibold" : ""
            }`}
          >
            {idx + 1}. {stepLabels[key].split(" ")[0]}
          </span>
        ))}
      </div>
    </div>
  );
}
