export function MountainDivider({ variant = 'toSand' }) {
  if (variant === 'toPine') {
    return (
      <div className="w-full overflow-hidden bg-warmwhite -mb-px" aria-hidden="true">
        <svg viewBox="0 0 1440 68" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-11 sm:h-16" preserveAspectRatio="none">
          <path d="M0 44L220 18L460 38L720 10L980 36L1220 16L1440 34V68H0V44Z" fill="#2F5D50" fillOpacity="0.22" />
          <path d="M0 54L260 30L540 48L820 20L1100 44L1320 26L1440 38V68H0V54Z" fill="#2F5D50" />
        </svg>
      </div>
    );
  }

  if (variant === 'fromPine') {
    return (
      <div className="w-full overflow-hidden bg-pine -mb-px" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-10 sm:h-14" preserveAspectRatio="none">
          <path d="M0 32L240 48L520 20L800 44L1080 18L1300 38L1440 26V60H0V32Z" fill="#FBF8F3" />
        </svg>
      </div>
    );
  }

  if (variant === 'softSand') {
    return (
      <div className="w-full overflow-hidden bg-warmwhite -mb-px" aria-hidden="true">
        <svg viewBox="0 0 1440 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-8 sm:h-10" preserveAspectRatio="none">
          <path d="M0 36L280 14L580 32L900 10L1180 28L1440 16V44H0V36Z" fill="#F4EDE2" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden bg-warmwhite" aria-hidden="true">
      <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-8 sm:h-10" preserveAspectRatio="none">
        <path d="M0 40L240 16L480 34L740 8L1020 32L1260 14L1440 28" stroke="#EADFCF" strokeWidth="2" fill="none" />
        <path d="M0 48L240 24L480 42L740 18L1020 40L1260 22L1440 36V48H0Z" fill="#F4EDE2" />
      </svg>
    </div>
  );
}
