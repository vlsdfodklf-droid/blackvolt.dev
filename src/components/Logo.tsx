type LogoProps = { compact?: boolean }

export function Logo({ compact = false }: LogoProps) {
  return (
    <span className={`logo-frame${compact ? ' logo-frame--compact' : ''}`}>
      <img src="/assets/logo/BlackVolt_Logo_Official.png" alt="BlackVolt — Digital Systems & Automation" width="1254" height="1254" />
    </span>
  )
}
