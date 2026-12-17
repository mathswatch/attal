import { cn } from "@/lib/utils";

const TONES = {
  dark: { line: "bg-brand-sky/70", text: "text-brand-sky" },
  light: { line: "bg-brand-blue", text: "text-brand-blue" },
  white: { line: "bg-white", text: "text-white" },
};

export default function Eyebrow({ children, tone = "dark", className }) {
  const { line, text } = TONES[tone] || TONES.dark;
  return (
    <span className={cn("flex items-center gap-4", className)}>
      <span className={cn("h-px w-10", line)} />
      <span
        className={cn(
          "text-[10px] font-semibold uppercase tracking-[0.28em] sm:text-[11px]",
          text
        )}
      >
        {children}
      </span>
    </span>
  );
}