import { cn } from "@/lib/utils";
import React from "react";

export default function DelBtn({ disabled }: { disabled: boolean }) {
  return (
    <button
      className={cn(
        "rounded-full",
        "text-mythemecolor",
        disabled ? "bg-amber-700" : "bg-blue-700 text-amber-50"
      )}
    >
      Press Me
    </button>
  );
}
