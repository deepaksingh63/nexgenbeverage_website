export default function SectionIntro({ eyebrow, title, copy, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title mt-6">{title}</h2>
      <p className="section-copy mt-5">{copy}</p>
    </div>
  )
}
