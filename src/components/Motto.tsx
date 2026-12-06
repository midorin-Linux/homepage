export function Motto() {
  return (
    <section className="flex flex-1 items-center justify-center p-8">
      <figure className="flex flex-col items-center gap-6">
        <blockquote className="flex items-center gap-6">
          <span className="hidden h-px w-12 bg-foreground/40 sm:block" />
          <p className="text-center font-['Shippori_Mincho','Yu_Mincho','YuMincho','Hiragino_Mincho_ProN','Noto_Serif_JP',serif] text-[clamp(1.25rem,6.5vw,2.75rem)] leading-loose font-light tracking-[0.25em] text-nowrap sm:text-[clamp(1.25rem,3.5vw,2.75rem)]">
            私は雰囲気で
            <br className="sm:hidden" />
            開発と研究をしている
          </p>
          <span className="hidden h-px w-12 bg-foreground/40 sm:block" />
        </blockquote>
        <figcaption className="text-xs tracking-[0.3em] text-muted-foreground italic">
          midorin-Linux
        </figcaption>
      </figure>
    </section>
  )
}
