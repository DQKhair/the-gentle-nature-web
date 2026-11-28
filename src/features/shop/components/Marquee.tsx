import { trustItems } from "../content";

export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-black/5 bg-ink py-4 text-white">
      <div className="marquee-mask">
        <ul className="marquee flex w-max gap-12 text-sm tracking-widest uppercase hover:[animation-play-state:paused]">
          {[...trustItems, ...trustItems].map((text, i) => (
            <li key={i} aria-hidden={i >= trustItems.length} className="flex items-center gap-12">
              {text}
              <span className="text-sun">✦</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
