import type { Stat } from "@/types";

/** Large figure with a caption, used in the Key figures band. Render inside a <dl>. */
export function StatItem({ value, label }: Stat) {
  return (
    <div className="flex flex-col-reverse border-t border-white/20 pt-4">
      <dt className="mt-2 max-w-[16rem] text-sm text-brand-100">{label}</dt>
      <dd className="font-serif text-4xl whitespace-nowrap text-white xl:text-[2.75rem]">{value}</dd>
    </div>
  );
}
