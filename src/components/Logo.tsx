import Link from "next/link";
import { SparkleIcon, StarIcon } from "./icons";

const SPARKLES = [
  { top: "-30%", left: "4%", size: 10, delay: "0s" },
  { top: "60%", left: "14%", size: 7, delay: "1.1s" },
  { top: "-20%", left: "36%", size: 8, delay: "0.5s" },
  { top: "70%", left: "48%", size: 10, delay: "1.7s" },
  { top: "-35%", left: "64%", size: 7, delay: "0.8s" },
  { top: "55%", left: "78%", size: 9, delay: "0.2s" },
  { top: "-10%", left: "92%", size: 8, delay: "1.4s" },
];

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 font-bold whitespace-nowrap"
    >
      <span className="relative">
        Burger Galaxy
        {SPARKLES.map(({ top, left, size, delay }) => (
          <StarIcon
            key={`${top}-${left}`}
            className="pointer-events-none absolute text-teal-400 opacity-0 motion-safe:animate-twinkle"
            style={{ top, left, width: size, height: size, animationDelay: delay }}
          />
        ))}
      </span>
      <SparkleIcon className="size-6" />
    </Link>
  );
}
