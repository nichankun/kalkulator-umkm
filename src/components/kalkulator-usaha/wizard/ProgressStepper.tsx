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
  setStep,
}: {
  step: StepKey;
  setStep: React.Dispatch<React.SetStateAction<StepKey>>;
}) {
  const steps: StepKey[] = ["step1", "step2", "step3", "step4", "step5"];
  const stepIndex = steps.indexOf(step);
  const progressVal = ((stepIndex + 1) / steps.length) * 100;

  return (
    <div className="mt-6 w-full">
      {/* 📊 Info langkah */}
      <div className="mb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 text-xs sm:text-sm text-muted-foreground">
        <span className="font-medium">
          Langkah {stepIndex + 1} dari {steps.length}
        </span>
        <span className="text-primary font-semibold tracking-tight">
          {stepLabels[step] || ""}
        </span>
      </div>

      {/* 📈 Progress bar */}
      <Progress
        value={progressVal}
        className="h-3 rounded-full bg-muted transition-all duration-300"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressVal}
        aria-label={`Progres langkah ${stepIndex + 1} dari ${steps.length}`}
      />

      {/* 🔢 Langkah kecil di bawah progress */}
      <div className="mt-4 flex justify-between text-[11px] sm:text-xs text-muted-foreground font-medium">
        {steps.map((key, idx) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              if (idx <= stepIndex) {
                setStep(key);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            aria-current={idx === stepIndex ? "step" : undefined}
            className={`transition ${
              idx === stepIndex
                ? "text-primary font-semibold"
                : idx < stepIndex
                ? "hover:text-primary cursor-pointer"
                : "opacity-60 cursor-not-allowed"
            }`}
            disabled={idx > stepIndex}
          >
            {idx + 1}. {stepLabels[key].split(" ")[0]}
          </button>
        ))}
      </div>
    </div>
  );
}
