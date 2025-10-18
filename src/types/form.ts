"use client";

import type { ReactNode, ReactElement } from "react";
import type { NilaiFormulir } from "@/lib/formschema";

/**
 * 📦 State dasar untuk setiap field
 */
export type FieldState<V> = {
  value: V;
  meta?: {
    errors?: string[];
    isTouched?: boolean;
    isValid?: boolean;
  };
};

/**
 * 🧠 API untuk field tunggal
 */
export type FieldApiLike<V> = {
  state: FieldState<V>;
  handleChange: (value: V) => void;
  handleBlur?: () => void;
};

/**
 * 📚 API untuk field array (list data)
 */
export type FieldArrayApiLike<T> = {
  state: { value: T[] };
  removeValue: (index: number) => void;
  pushValue: (item: T) => void;
};

/**
 * 🪄 FieldComponent lengkap:
 * - ✅ field tunggal (top-level)
 * - ✅ field array (top-level)
 * - ✅ nested field (`capitalItems.0.name`, `hppItems.2.cost`, dst.)
 */
export type FieldComponent = {
  // 🧪 Untuk field tunggal (top-level)
  <K extends keyof NilaiFormulir>(props: {
    name: K;
    children: (field: FieldApiLike<NilaiFormulir[K]>) => ReactNode;
  }): ReactElement;

  // 📊 Untuk field array (top-level)
  <K extends keyof NilaiFormulir>(props: {
    name: K;
    mode: "array";
    children: (
      fa: FieldArrayApiLike<NilaiFormulir[K] extends (infer U)[] ? U : never>
    ) => ReactNode;
  }): ReactElement;

  // 🧬 NEW: Nested path (contoh: capitalItems.0.name)
  <T>(props: {
    name: string;
    children: (field: FieldApiLike<T>) => ReactNode;
  }): ReactElement;
};

/**
 * 🧰 Bentuk objek `form` yang akan dikirim ke semua komponen Step
 * ✅ Semua komponen sekarang auto-type aman dan future-proof
 */
export type FormLike = {
  Field: FieldComponent;
};
