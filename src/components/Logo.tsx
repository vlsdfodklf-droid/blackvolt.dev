type LogoProps = { compact?: boolean }

export function Logo({ compact = false }: LogoProps) {
  return (
    <span className={`logo-frame${compact ? ' logo-frame--compact' : ''}`} role="img" aria-label="BlackVolt — Digital Systems & Automation">
      <strong className="logo-wordmark">Black<span className="logo-volt"><b>V</b>olt</span></strong>
      <small>Digital systems & automation</small>
    </span>
  )
}
