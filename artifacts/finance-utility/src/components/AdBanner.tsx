import React from "react";

export function AdBanner({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full h-24 border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center text-slate-400 font-medium ${className}`}>
      Advertisement Space
    </div>
  );
}
