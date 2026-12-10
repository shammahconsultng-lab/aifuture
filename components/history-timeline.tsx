const milestones = [
  { year: '1950', title: 'Can machines think?', desc: 'Alan Turing proposes the "imitation game" — later called the Turing Test.' },
  { year: '1956', title: 'AI gets its name', desc: 'The Dartmouth workshop coins "artificial intelligence" and launches the field.' },
  { year: '1966', title: 'ELIZA', desc: 'One of the first chatbots fools people with simple pattern matching.' },
  { year: '1974–80s', title: 'The AI winters', desc: 'Big promises, small results. Funding dries up — twice.' },
  { year: '1997', title: 'Deep Blue wins', desc: "IBM's computer beats world chess champion Garry Kasparov." },
  { year: '2012', title: 'Deep learning breaks out', desc: 'AlexNet crushes an image-recognition contest using neural networks and GPUs.' },
  { year: '2016', title: 'AlphaGo', desc: 'DeepMind beats a world champion at Go, a game thought too intuitive for machines.' },
  { year: '2017', title: 'The Transformer', desc: '"Attention Is All You Need" introduces the architecture behind modern chatbots.' },
  { year: '2022', title: 'ChatGPT goes public', desc: 'Generative AI reaches 100 million users in about two months.' },
  { year: 'Now', title: 'Agents & regulation', desc: 'AI that takes actions, works across text, images and voice — and new laws like the EU AI Act.' },
]

export function HistoryTimeline() {
  return (
    <section id="history" aria-labelledby="history-heading" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <div className="flex flex-col gap-3 pb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">The history</p>
        <h2 id="history-heading" className="font-display text-3xl font-bold tracking-tight text-balance md:text-5xl">
          AI is not new. It&apos;s 70 years of ideas finally clicking.
        </h2>
      </div>
      <ol className="relative flex flex-col border-l-2 border-primary/30 md:ml-24">
        {milestones.map((m) => (
          <li key={m.year} className="relative flex flex-col gap-1 pb-8 pl-6 last:pb-0 md:pl-8">
            <span aria-hidden="true" className="absolute top-1.5 -left-[7px] size-3 rounded-full bg-primary ring-4 ring-background" />
            <span className="font-mono text-sm font-semibold text-primary md:absolute md:top-0.5 md:-left-28 md:w-20 md:text-right">
              {m.year}
            </span>
            <h3 className="font-display text-xl font-semibold">{m.title}</h3>
            <p className="max-w-2xl leading-relaxed text-muted-foreground">{m.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
