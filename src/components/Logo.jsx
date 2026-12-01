// Brand mark for each center. Uses an official image if `center.logo` is set,
// otherwise renders a clean gradient monogram from the center's initials.
export default function Logo({ center, size = 56, rounded = 16, className = '' }) {
  const dimension = { width: size, height: size, minWidth: size, borderRadius: rounded }

  if (center.logo) {
    return (
      <img
        src={center.logo}
        alt={`${center.short} logo`}
        loading="lazy"
        style={dimension}
        className={`object-cover ${className}`}
      />
    )
  }

  return (
    <div
      style={{
        ...dimension,
        background: `linear-gradient(135deg, ${center.brand.from}, ${center.brand.to})`,
      }}
      className={`relative grid place-items-center overflow-hidden text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] ${className}`}
      aria-label={`${center.short} logo`}
    >
      {/* subtle gloss */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/25 to-transparent opacity-60" />
      <span
        className="relative font-display font-semibold leading-none tracking-tight"
        style={{ fontSize: size * 0.42 }}
      >
        {center.initials}
      </span>
    </div>
  )
}
