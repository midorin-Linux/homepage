import { SOCIALS } from "@/data/socials"

export function SocialIcons() {
  return (
    <div className="flex justify-center gap-2 sm:justify-start sm:gap-4">
      {SOCIALS.map(({ label, href, path }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          className="text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
        >
          <svg
            role="img"
            aria-label={label}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            className="size-12 fill-current p-2 sm:size-16"
          >
            <path d={path} />
          </svg>
        </a>
      ))}
    </div>
  )
}
