type SectionHeadingProps = {
  eyebrow: string
  title: string
  text?: string
  inverse?: boolean
}

export function SectionHeading({ eyebrow, title, text, inverse = false }: SectionHeadingProps) {
  return (
    <div className={`section-heading${inverse ? ' section-heading--inverse' : ''}`}>
      <p className="eyebrow"><span aria-hidden="true" />{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="section-intro">{text}</p>}
    </div>
  )
}
