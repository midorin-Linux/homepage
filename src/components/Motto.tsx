export function Motto() {
  return (
    <section className="flex flex-1 items-center justify-center p-8">
      <figure className="flex flex-col items-center gap-6">
        <blockquote className="flex items-center gap-6">
          <span className="h-px w-12 bg-foreground/40" />
          <p className="font-['Shippori_Mincho','Yu_Mincho','YuMincho','Hiragino_Mincho_ProN','Noto_Serif_JP',serif] text-[clamp(1.25rem,3.5vw,2.75rem)] font-light tracking-[0.25em] text-nowrap">
            私は雰囲気で開発と研究をしている
          </p>
          <span className="h-px w-12 bg-foreground/40" />
        </blockquote>
        <figcaption className="text-xs tracking-[0.3em] text-muted-foreground italic">
          midorin-Linux
        </figcaption>
      </figure>
    </section>
  )
}
