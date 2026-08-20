type ArrowIconProps = { direction?: 'right' | 'down' | 'up' }

export function ArrowIcon({ direction = 'right' }: ArrowIconProps) {
  return (
    <svg className={`arrow-icon arrow-icon--${direction}`} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  )
}
