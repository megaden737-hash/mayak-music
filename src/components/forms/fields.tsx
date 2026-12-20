"use client";

import { cn } from "@/lib/utils";

export function FieldError({ message }: { message?: string | null }) {
  if (!message) return null;
  return <p className="mt-1.5 text-sm text-red-400">{message}</p>;
}

export function TextField({
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  autoComplete,
  className,
}: {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      {label && <span className="mb-1.5 block text-xs text-foreground/50">{label}</span>}
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className={cn("field", error && "field-error")}
        aria-invalid={Boolean(error)}
      />
      <FieldError message={error} />
    </label>
  );
}
