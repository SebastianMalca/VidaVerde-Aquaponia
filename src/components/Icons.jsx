const icons = {
  sprout: (
    <>
      <path d="M12 21v-7.5" />
      <path d="M12 13.5c0-4.1 3.2-7.5 7.5-7.5 0 4.1-3.2 7.5-7.5 7.5Z" />
      <path d="M12 13.5C12 9.4 8.8 6 4.5 6c0 4.1 3.2 7.5 7.5 7.5Z" />
    </>
  ),
  leaf: (
    <>
      <path d="M20 4C11.5 4 4.5 8.5 4.5 16.2c0 1.9 1.2 3.3 3.2 3.3C15.5 19.5 20 13 20 4Z" />
      <path d="M4 21c2.8-5.6 7.2-9.6 12.5-12" />
    </>
  ),
  flask: (
    <>
      <path d="M9 3h6" />
      <path d="M10 3v6.2L5.2 18a2 2 0 0 0 1.8 3h10a2 2 0 0 0 1.8-3L14 9.2V3" />
      <path d="M7.4 14.5h9.2" />
    </>
  ),
  thermometer: (
    <>
      <path d="M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0Z" />
      <path d="M12 9.5v7.5" />
      <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  oxygen: (
    <>
      <circle cx="8" cy="7.5" r="3" />
      <circle cx="16.5" cy="5.5" r="1.6" />
      <circle cx="16" cy="14" r="3.5" />
      <circle cx="7.5" cy="17" r="2.2" />
    </>
  ),
  droplet: (
    <>
      <path d="M12 3.2c3.6 3.9 5.8 6.8 5.8 9.6a5.8 5.8 0 0 1-11.6 0c0-2.8 2.2-5.7 5.8-9.6Z" />
      <path d="M9.6 13.2a2.6 2.6 0 0 0 2.4 2.6" />
    </>
  ),
  activity: <path d="M3 12h4.2l2.1-5.4 4.1 11 2.2-5.6H21" />,
  fish: (
    <>
      <path d="M3 12c3-4.2 7.5-5.2 11.8-3.2L19 6v12l-4.2-2.8C10.5 17.2 6 16.2 3 12Z" />
      <circle cx="7.5" cy="10.5" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  arrowRight: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  arrowLeft: (
    <>
      <path d="M20 12H5" />
      <path d="m11 18-6-6 6-6" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  play: <path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="currentColor" stroke="none" />,
  pause: (
    <>
      <path d="M9 5v14" />
      <path d="M15 5v14" />
    </>
  ),
}

export default function Icon({ name, size = 20, strokeWidth = 1.7, className = '' }) {
  const content = icons[name]

  if (!content) return null

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {content}
    </svg>
  )
}
