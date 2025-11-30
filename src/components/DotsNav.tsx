"use client";
export default function DotsNav({ count, activeIndex, onSelect }:{
  count:number; activeIndex:number; onSelect:(i:number)=>void;
}) {
  return (
    <div className="absolute bottom-6 right-6 flex gap-2">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          aria-label={`Go to slide ${i + 1}`}
          onClick={() => onSelect(i)}
          className={`size-3 rounded-full ring-2 ring-white/50 focus:outline-none focus:ring-4
                      ${i === activeIndex ? "bg-white" : "bg-white/30 hover:bg-white/60"}`}
        />
      ))}
    </div>
  );
}
