import { Check, X } from 'lucide-react'

const pros = [
  ['Speed at scale', 'Summarises, sorts and drafts in seconds what takes people hours.'],
  ['Always available', 'Tutors, translators and support assistants that work 24/7.'],
  ['Spots patterns', 'Finds signals in medical scans, weather or fraud data humans miss.'],
  ['Lowers barriers', 'Helps anyone code, design or write in a second language.'],
]

const cons = [
  ['Confidently wrong', 'AI can "hallucinate" facts and sources that sound real but are not.'],
  ['Inherits bias', 'Trained on human data, it can repeat unfair patterns about people.'],
  ['Energy & cost', 'Large models use a lot of electricity, water and computing power.'],
  ['Skills shift', 'Some tasks and jobs change fast — learning to adapt matters.'],
]

function Column({ title, items, tone }: { title: string; items: string[][]; tone: 'pro' | 'con' }) {
  const Icon = tone === 'pro' ? Check : X
  return (
    <div className="flex flex-1 flex-col gap-5 rounded-2xl border border-border bg-card p-6 md:p-8">
      <h3 className="flex items-center gap-3 font-display text-2xl font-bold">
        <span
          className={
            tone === 'pro'
              ? 'flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground'
              : 'flex size-9 items-center justify-center rounded-full bg-foreground text-background'
          }
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
        {title}
      </h3>
      <ul className="flex flex-col divide-y divide-border">
        {items.map(([t, d]) => (
          <li key={t} className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0">
            <span className="font-semibold">{t}</span>
            <span className="leading-relaxed text-muted-foreground">{d}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProsCons() {
  return (
    <section id="pros-cons" aria-labelledby="pc-heading" className="scroll-mt-20 bg-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">The pros and cons</p>
          <h2 id="pc-heading" className="font-display text-3xl font-bold tracking-tight text-balance md:text-5xl">
            A powerful tool — with a few sharp edges.
          </h2>
        </div>
        <div className="flex flex-col gap-6 md:flex-row">
          <Column title="Pros" items={pros} tone="pro" />
          <Column title="Cons" items={cons} tone="con" />
        </div>
      </div>
    </section>
  )
}
