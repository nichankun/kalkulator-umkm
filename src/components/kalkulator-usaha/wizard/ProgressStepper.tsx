"use client";

import * as React from "react";
import { Progress } from "@/components/ui/progress";

export type StepKey = "step1" | "step2" | "step3" | "step4" | "step5";

export function ProgressStepper({
  step,
  setStep,
}: {
  step: StepKey;
  setStep: React.Dispatch<React.SetStateAction<StepKey>>;
}) {
  const stepIndex = ["step1", "step2", "step3", "step4", "step5"].indexOf(step);
  const progressVal = ((stepIndex + 1) / 5) * 100;

  return (
    <div className="mt-4">
      <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
        <span>Langkah {stepIndex + 1} / 5</span>
        <span className="font-medium">
          {step === "step1" && "Identitas"}
          {step === "step2" && "Modal Awal"}
          {step === "step3" && "HPP"}
          {step === "step4" && "Harga & Target"}
          {step === "step5" && "Operasional"}
        </span>
      </div>
      <Progress value={progressVal} className="h-2 rounded-full" />
    </div>
  );
}
