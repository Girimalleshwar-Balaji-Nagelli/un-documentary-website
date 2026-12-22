export function Plate({ title, text }: { title: string; text: string }) {
  return (
    <figure className="m-0 border border-gold/40 bg-deep p-8 text-center md:p-14">
      <p className="mb-4 text-xs tracking-[.4em] text-bright">DIAGRAM · NOT A PHOTOGRAPH</p>
      <h4 className="font-serif text-4xl text-ink md:text-6xl">{title}</h4>
      <div className="mx-auto my-6 h-px w-24 bg-gold" />
      <p className="mx-auto max-w-2xl text-mute">{text}</p>
    </figure>
  )
}
