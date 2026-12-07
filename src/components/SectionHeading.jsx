export default function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  centered = false,
  className = '',
  titleId,
}) {
  const classNames = [
    'section-heading',
    light && 'section-heading--light',
    centered && 'section-heading--centered',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classNames}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={titleId}>{title}</h2>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  )
}
