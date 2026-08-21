const logoUrl = '/assets/logo/BlackVolt_Logo_Official_Transparent.webp'

type LogoProps = { compact?: boolean }

export function Logo({ compact = false }: LogoProps) {
  return (
    <span className={`logo-frame${compact ? ' logo-frame--compact' : ''}`}>
      <img src={logoUrl} width="600" height="203" alt="BlackVolt — Digital Systems & Automation" decoding="async" fetchPriority="high" />
    </span>
  )
}
