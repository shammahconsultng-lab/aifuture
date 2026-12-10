const schedule = [
  { time: '09:30', title: 'How we got here', desc: 'Seventy years of AI history in one fast, story-driven talk.', href: '#history' },
  { time: '10:30', title: 'The good and the not-so-good', desc: 'An honest debate on what AI improves and what it costs.', href: '#pros-cons' },
  { time: '11:45', title: 'Risk, safety and you', desc: 'Bias, deepfakes, privacy, and how to protect yourself.', href: '#risks' },
  { time: '13:30', title: 'Use-case lab', desc: 'Teams match real business problems to AI solutions — or reject them.', href: '#use-cases' },
  { time: '15:30', title: 'Measuring the benefit', desc: 'Pitch your use case and prove the value with simple numbers.', href: '#use-cases' },
]

export function Tracks() {
  return (
    <section aria-labelledby="schedule-heading" className="bg-secondary text-secondary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16">
        <h2 id="schedule-heading" className="font-display text-3xl font-bold tracking-tight md:text-4xl">
          The day, at a glance
        </h2>
        <ol className="grid gap-px overflow-hidden rounded-xl bg-secondary-foreground/15 sm:grid-cols-2 lg:grid-cols-5">
          {schedule.map((s) => (
            <li key={s.time} className="bg-secondary">
              <a href={s.href} className="group flex h-full flex-col gap-2 p-5 transition-colors hover:bg-secondary-foreground/5">
                <span className="font-mono text-sm text-accent">{s.time}</span>
                <span className="font-display text-lg font-semibold group-hover:underline">{s.title}</span>
                <span className="text-sm leading-relaxed text-secondary-foreground/70">{s.desc}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
