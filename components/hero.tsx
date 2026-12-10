import Image from 'next/image'
import { CalendarDays, MapPin, Mic, Users } from 'lucide-react'

const facts = [
  { icon: Mic, label: 'Speaker: Topaz' },
  { icon: CalendarDays, label: 'Saturday, 13 March 2027' },
  { icon: MapPin, label: 'City Youth Innovation Hub' },
  { icon: Users, label: 'Ages 15–24 · Free entry' },
]

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:gap-14">
        <div className="flex flex-1 flex-col gap-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            A one-day AI summit for young minds
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-none tracking-tight text-balance md:text-7xl">
            Don&apos;t just use AI. <span className="highlight">Understand it.</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Where it came from, what it&apos;s great at, where it fails, and how real businesses decide when AI is the
            right tool. Talks, live demos, and a hands-on use-case lab.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#register"
              className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Register for free
            </a>
            <a
              href="#use-cases"
              className="rounded-full border border-foreground/20 px-6 py-3 font-medium transition-colors hover:bg-card"
            >
              Try the use-case lab
            </a>
          </div>
          <ul className="flex flex-col gap-2 pt-2 text-sm sm:flex-row sm:flex-wrap sm:gap-6">
            {facts.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="size-4 text-primary" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative flex-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
            <Image
              src="/images/hero-workshop.png"
              alt="Teenagers gathered around laptops during a hands-on AI workshop"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
