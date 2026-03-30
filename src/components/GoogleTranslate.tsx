"use client";

import { Globe } from "lucide-react";

export default function GoogleTranslate() {
  return (
    <div className="flex items-center gap-1.5">
      <Globe className="w-4 h-4 text-primary shrink-0" />
      <div id="google_translate_element" />
    </div>
  );
}
