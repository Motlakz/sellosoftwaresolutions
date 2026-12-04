/* eslint-disable @next/next/no-img-element -- small local icons, incl. .ico/.svg that next/image won't optimise */

/** A product's real icon; products without one get their wordmark initial in brand colours. */
export default function AppIcon({
  src,
  name,
  bg,
  fg,
  size = 44,
  className = "",
}: {
  src?: string;
  name: string;
  bg?: string;
  fg?: string;
  size?: number;
  className?: string;
}) {
  const style = { width: size, height: size };
  if (src) {
    return (
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        style={style}
        className={`shrink-0 rounded-[28%] object-cover shadow-[0_6px_18px_-8px_rgba(0,0,0,.45)] ${className}`}
      />
    );
  }
  return (
    <span
      aria-hidden
      style={{ ...style, background: bg, color: fg, fontSize: size * 0.46 }}
      className={`grid shrink-0 place-items-center rounded-[28%] font-display font-bold shadow-[0_6px_18px_-8px_rgba(0,0,0,.45)] ${className}`}
    >
      {name.charAt(0)}
    </span>
  );
}
