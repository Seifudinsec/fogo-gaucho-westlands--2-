/* ============================================================
   SectionDivider — Gold hairline with flame motif
   ============================================================ */
import { Flame } from "lucide-react";

export default function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-2" style={{ background: "oklch(0.10 0.015 45)" }}>
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, oklch(0.72 0.12 75 / 0.3))" }} />
      <div className="mx-4">
        <Flame size={14} className="text-[oklch(0.72_0.12_75)]" fill="oklch(0.72 0.12 75 / 0.3)" />
      </div>
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, oklch(0.72 0.12 75 / 0.3))" }} />
    </div>
  );
}
