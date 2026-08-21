import logoUrl from '../../assets/logo/BlackVolt_Logo_Official.png'

type LogoProps = { compact?: boolean }

export function Logo({ compact = false }: LogoProps) {
  return (
    <span className={`logo-frame${compact ? ' logo-frame--compact' : ''}`}>
      <img src={logoUrl} width="1254" height="1254" alt="BlackVolt — Digital Systems & Automation" />
    </span>
  )
}
