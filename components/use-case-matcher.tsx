'use client'

import { useState } from 'react'
import { ArrowRight, CircleCheck, CircleAlert, CircleX } from 'lucide-react'
import { cn } from '@/lib/utils'

type Fit = 'strong' | 'careful' | 'poor'

type Need = {
  id: string
  business: string
  need: string
  useCase: string
  benefits: string[]
  measure: string
  caution: string
  fit: Fit
}

const needs: Need[] = [
  {
    id: 'support',
    business: 'Online clothing shop',
    need: 'Customers wait hours for answers to simple questions.',
    useCase: 'AI assistant that answers order, sizing and returns questions, handing hard cases to a human.',
    benefits: ['Replies in seconds, day or night', 'Staff focus on tricky complaints', 'Consistent answers'],
    measure: 'Average reply time and % of questions solved without a human.',
    caution: 'Must not invent policies — connect it only to the shop’s real FAQ and order data.',
    fit: 'strong',
  },
  {
    id: 'stock',
    business: 'Neighbourhood bakery',
    need: 'Too much bread is thrown away at the end of each day.',
    useCase: 'Demand forecasting using past sales, weather and local events to plan daily baking.',
    benefits: ['Less food waste', 'Lower ingredient costs', 'Fewer sold-out shelves'],
    measure: 'Kilograms of waste per week, before vs. after.',
    caution: 'Needs a few months of clean sales records to be reliable.',
    fit: 'strong',
  },
  {
    id: 'fraud',
    business: 'Mobile money app',
    need: 'Scam transfers are rising and hard to spot manually.',
    useCase: 'Anomaly detection that flags unusual transactions for review in real time.',
    benefits: ['Stops fraud faster', 'Protects users’ savings', 'Builds trust in the app'],
    measure: 'Fraud losses and false-alarm rate.',
    caution: 'Too many false alarms block honest users — tune it and offer a quick appeal.',
    fit: 'strong',
  },
  {
    id: 'marketing',
    business: 'Student-run events brand',
    need: 'No time or budget to produce social posts every week.',
    useCase: 'Generative AI to brainstorm captions and draft visuals that the team edits and approves.',
    benefits: ['Faster content', 'More ideas to choose from', 'Small team, bigger reach'],
    measure: 'Posts per week and engagement rate.',
    caution: 'Review everything. Label AI images and check you have rights to any style or likeness.',
    fit: 'careful',
  },
  {
    id: 'hiring',
    business: 'Growing tech start-up',
    need: 'Hundreds of job applications and no time to read them.',
    useCase: 'Letting AI automatically reject candidates based on their CVs.',
    benefits: ['Saves screening time'],
    measure: 'Time-to-hire — but also fairness across applicant groups.',
    caution: 'High risk of bias and is regulated in many places. A better use: AI summarises CVs, humans decide.',
    fit: 'poor',
  },
  {
    id: 'spreadsheet',
    business: 'Family hardware store',
    need: 'Adding up the same weekly totals takes 20 minutes.',
    useCase: 'Using AI for a fixed, simple calculation.',
    benefits: ['Little to none'],
    measure: 'Not worth measuring.',
    caution: 'A spreadsheet formula is cheaper, exact and explainable. Not every problem needs AI.',
    fit: 'poor',
  },
]

const fitMeta: Record<Fit, { label: string; icon: typeof CircleCheck; className: string }> = {
  strong: { label: 'Strong fit', icon: CircleCheck, className: 'bg-primary text-primary-foreground' },
  careful: { label: 'Fit with care', icon: CircleAlert, className: 'bg-accent text-accent-foreground' },
  poor: { label: 'Not a valid use', icon: CircleX, className: 'bg-foreground text-background' },
}

export function UseCaseMatcher() {
  const [activeId, setActiveId] = useState(needs[0].id)
  const active = needs.find((n) => n.id === activeId) ?? needs[0]
  const meta = fitMeta[active.fit]
  const FitIcon = meta.icon

  return (
    <section id="use-cases" aria-labelledby="uc-heading" className="scroll-mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">The use-case lab</p>
          <h2 id="uc-heading" className="font-display text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Start with the business need — not the tech.
          </h2>
          <p className="max-w-2xl leading-relaxed text-primary-foreground/80">
            Pick a real problem. See the AI use case it maps to, the benefit it delivers, how to measure it — and
            when the honest answer is &ldquo;don&apos;t use AI here.&rdquo;
          </p>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">
          <div role="tablist" aria-label="Business needs" aria-orientation="vertical" className="flex flex-col gap-2 lg:w-2/5">
            {needs.map((n) => {
              const selected = n.id === activeId
              return (
                <button
                  key={n.id}
                  role="tab"
                  id={`tab-${n.id}`}
                  aria-selected={selected}
                  aria-controls="use-case-panel"
                  onClick={() => setActiveId(n.id)}
                  className={cn(
                    'flex flex-col gap-1 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                    selected
                      ? 'border-card bg-card text-card-foreground'
                      : 'border-primary-foreground/25 hover:bg-primary-foreground/10',
                  )}
                >
                  <span className={cn('text-xs font-semibold uppercase tracking-wider', selected ? 'text-primary' : 'text-primary-foreground/70')}>
                    {n.business}
                  </span>
                  <span className="text-sm font-medium leading-snug">{n.need}</span>
                </button>
              )
            })}
          </div>

          <div
            id="use-case-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            aria-live="polite"
            className="flex flex-1 flex-col gap-6 rounded-2xl bg-card p-6 text-card-foreground md:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-muted-foreground">{active.business}</span>
              <span className={cn('flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold', meta.className)}>
                <FitIcon className="size-4" aria-hidden="true" />
                {meta.label}
              </span>
            </div>

            <div className="flex flex-col gap-3 md:flex-row md:items-start">
              <div className="flex flex-1 flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Business need</span>
                <p className="font-display text-lg font-semibold leading-snug">{active.need}</p>
              </div>
              <ArrowRight className="hidden size-6 shrink-0 text-primary md:mt-6 md:block" aria-hidden="true" />
              <div className="flex flex-1 flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">AI use case</span>
                <p className="font-display text-lg font-semibold leading-snug">{active.useCase}</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Benefits</span>
              <ul className="flex flex-wrap gap-2">
                {active.benefits.map((b) => (
                  <li key={b} className="rounded-full bg-muted px-3 py-1 text-sm">
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <dl className="grid gap-4 border-t border-border pt-5 md:grid-cols-2">
              <div className="flex flex-col gap-1">
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">How to measure it</dt>
                <dd className="leading-relaxed">{active.measure}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Watch out for</dt>
                <dd className="leading-relaxed">{active.caution}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-primary-foreground/25 p-6 md:flex-row md:items-center md:gap-8">
          <p className="font-display text-xl font-semibold">The 3-question test for a valid use case</p>
          <ol className="flex flex-1 flex-col gap-2 text-sm leading-relaxed text-primary-foreground/85 md:flex-row md:gap-6">
            <li><strong className="text-accent">1.</strong> Is there a real, costly problem?</li>
            <li><strong className="text-accent">2.</strong> Is there good data to learn from?</li>
            <li><strong className="text-accent">3.</strong> Is a mistake safe to catch and fix?</li>
          </ol>
        </div>
      </div>
    </section>
  )
}
