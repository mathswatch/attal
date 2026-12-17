import { cn } from "@/lib/utils";

const LOGO_URL = "/attal-logo.png";

const SIZES = {
  sm: { img: "h-[52px]", box: "px-5 py-3.5" },
  md: { img: "h-14", box: "px-4 py-2.5" },
  xl: { img: "h-20", box: "px-4 py-2.5" },
};

export default function Logo({ size = "md", className }) {
  const { img, box } = SIZES[size] || SIZES.md;
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-xl bg-white shadow-sm",
        box,
        className
      )}
    >
      <img
        src={LOGO_URL}
        alt="Attal Accountants"
        className={cn("w-auto object-contain", img)}
      />
    </span>
  );
}