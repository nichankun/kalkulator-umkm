"use client";

import * as React from "react";
import { Progress } from "@/components/ui/progress";
import { useIsMobile } from "@/hooks/use-mobile";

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
  const isMobile = useIsMobile();
  const steps: StepKey[] = ["step1", "step2", "step3", "step4", "step5"];
  const stepIndex = steps.indexOf(step);
  const progressVal = ((stepIndex + 1) / steps.length) * 100;

  return (
    <div className={`mt-6 w-full ${isMobile ? "px-2" : ""}`}>
      {/* 📊 Info langkah */}
      <div
        className={`mb-3 flex flex-col ${
          isMobile
            ? "items-start gap-1 text-[11px]"
            : "sm:flex-row sm:items-center justify-between text-sm"
        } text-muted-foreground`}
      >
        <span className="font-medium">
          Langkah {stepIndex + 1} dari {steps.length}
        </span>
        <span
          className={`text-primary font-semibold tracking-tight ${
            isMobile ? "text-sm mt-1" : "text-base"
          }`}
        >
          {stepLabels[step] || ""}
        </span>
      </div>

      {/* 📈 Progress bar */}
      <Progress
        value={progressVal}
        className={`transition-all duration-300 ${
          isMobile ? "h-2 rounded-full" : "h-3 rounded-full"
        } bg-muted`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressVal}
        aria-label={`Progres langkah ${stepIndex + 1} dari ${steps.length}`}
      />

      {/* 🔢 Step indicator bawah */}
      <div
        className={`mt-4 flex justify-between ${
          isMobile ? "text-[10px]" : "text-[11px] sm:text-xs"
        } text-muted-foreground font-medium`}
      >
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
                : "opacity-50 cursor-not-allowed"
            } ${isMobile ? "px-1" : "px-2"}`}
            disabled={idx > stepIndex}
          >
            {idx + 1}. {stepLabels[key].split(" ")[0]}
          </button>
        ))}
      </div>
    </div>
  );
}
