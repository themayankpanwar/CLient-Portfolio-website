export default function BrandMark({ compact = false }) {
  return (
    <span className={`brand-mark${compact ? ' brand-mark--compact' : ''}`}>
      <img
        className="brand-mark__image"
        src="/images/rrc-zyvon-logo.png"
        alt="RRC ZYVON PRIVATE LIMITED"
        width="1280"
        height="640"
      />
    </span>
  )
}
