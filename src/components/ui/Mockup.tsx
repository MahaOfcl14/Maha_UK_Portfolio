import type { Project } from "@/data/content";

const bar = "h-1.5 rounded-full bg-white/10";

function Body({ id }: { id: Project["id"] }) {
  if (id === "codesync") return (
    <div className="grid h-full grid-cols-[1fr_1.35fr] gap-2 p-3">
      <div className="grid grid-rows-2 gap-2">
        {["from-violet/40", "from-cyan/30"].map((c) => (
          <div key={c} className={`grid place-items-center rounded-lg bg-gradient-to-br ${c} to-transparent`}><div className="size-10 rounded-full bg-white/15" /></div>
        ))}
      </div>
      <div className="space-y-2.5 rounded-lg bg-black/40 p-3 font-mono text-[10px] text-fog">
        <p><span className="text-violet">function</span> twoSum(nums, t) {"{"}</p>
        <p className="pl-3"><span className="text-violet">const</span> seen = <span className="text-cyan">new</span> Map();</p>
        <p className="pl-3">{"// ..."}</p><p>{"}"}</p>
        <div className={`${bar} w-3/4`} /><div className={`${bar} w-1/2`} />
      </div>
    </div>
  );
  if (id === "ecommerce") return (
    <div className="flex h-full flex-col gap-3 p-3">
      <div className="grid flex-1 grid-cols-3 gap-2">
        {["from-violet/35", "from-cyan/30", "from-blue-500/35"].map((c) => (
          <div key={c} className="flex flex-col gap-2 rounded-lg bg-black/35 p-2"><div className={`flex-1 rounded-md bg-gradient-to-br ${c} to-transparent`} /><div className={`${bar} w-4/5`} /><div className={`${bar} w-2/5`} /></div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-lg bg-black/35 px-3 py-2"><div className={`${bar} w-1/3`} /><span className="rounded-full bg-violet/60 px-3 py-1 text-[10px]">Checkout</span></div>
    </div>
  );
  if (id === "jobs") return (
    <div className="flex h-full flex-col gap-2 p-3">
      <div className="rounded-full border border-cyan/30 bg-black/40 px-3 py-1.5 text-[10px] text-fog">Search jobs</div>
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex flex-1 items-center gap-3 rounded-lg bg-black/35 px-3"><div className="size-7 rounded-md bg-gradient-to-br from-violet/50 to-cyan/30" /><div className="flex-1 space-y-2"><div className={`${bar} w-3/5`} /><div className={`${bar} w-2/5`} /></div><div className="h-5 w-12 rounded-full border border-white/15" /></div>
      ))}
    </div>
  );
  return (
    <div className="flex h-full flex-col gap-2 p-3">
      <div className="relative flex-1 rounded-lg bg-black/35">
        <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="absolute inset-0 size-full p-3">
          <defs><linearGradient id="cp" x2="0" y2="1"><stop stopColor="#3fd8f5" stopOpacity=".35" /><stop offset="1" stopColor="#3fd8f5" stopOpacity="0" /></linearGradient></defs>
          <path d="M0 78 40 62 75 70 110 42 150 54 190 28 230 39 265 16 300 24V100H0Z" fill="url(#cp)" />
          <path d="M0 78 40 62 75 70 110 42 150 54 190 28 230 39 265 16 300 24" fill="none" stroke="#3fd8f5" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      {[0, 1].map((i) => (
        <div key={i} className="flex items-center gap-3 rounded-lg bg-black/35 px-3 py-2"><div className="size-5 rounded-full bg-violet/50" /><div className={`${bar} flex-1`} /><div className={`${bar} w-12`} /></div>
      ))}
    </div>
  );
}

export default function Mockup({ id }: { id: Project["id"] }) {
  return (
    <figure>
      <div aria-hidden className="overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-[#15102e] to-[#071a26] shadow-[0_30px_80px_-35px_#9b5cff]">
        <div className="flex gap-1.5 border-b border-white/5 px-3 py-2.5">{[0, 1, 2].map((i) => <i key={i} className="size-2 rounded-full bg-white/15" />)}</div>
        <div className="aspect-[16/10]"><Body id={id} /></div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-fog/80">Illustrated preview, not a screenshot</figcaption>
    </figure>
  );
}
