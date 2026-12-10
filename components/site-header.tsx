const links = [
  { href: '#history', label: 'History' },
  { href: '#pros-cons', label: 'Pros & cons' },
  { href: '#risks', label: 'Risks' },
  { href: '#use-cases', label: 'Use cases' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
          <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-md bg-primary text-sm text-primary-foreground">
            TF
          </span>
          Think Forward
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm text-muted-foreground">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#register"
          className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          Save a seat
        </a>
      </div>
    </header>
  )
}
