const includes = ['All talks and the use-case lab', 'Lunch and snacks', 'Certificate of participation', 'Bring a laptop or phone (optional)']

export function Register() {
  return (
    <section id="register" aria-labelledby="register-heading" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <div className="flex flex-col gap-10 rounded-3xl border border-border bg-card p-8 md:flex-row md:items-center md:p-12">
        <div className="flex flex-1 flex-col gap-4">
          <h2 id="register-heading" className="font-display text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Your future will be shaped by AI. <span className="highlight">Help shape it back.</span>
          </h2>
          <p className="max-w-lg leading-relaxed text-muted-foreground">
            Seats are free but limited to 200 participants. Schools and youth groups can register as a team.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="mailto:hello@thinkforward.events?subject=Think%20Forward%20registration"
              className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Register by email
            </a>
            <a
              href="mailto:hello@thinkforward.events?subject=Team%20registration"
              className="rounded-full border border-foreground/20 px-6 py-3 font-medium transition-colors hover:bg-muted"
            >
              Bring a group
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-3 md:w-80">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Included</p>
          <ul className="flex flex-col divide-y divide-border">
            {includes.map((i) => (
              <li key={i} className="py-3 first:pt-0 last:pb-0">
                {i}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
