const risks = [
  { name: 'Deepfakes & misinformation', what: 'Fake videos, voices and images used to scam or mislead.', guard: 'Check the source, look for a second outlet, and pause before you share.' },
  { name: 'Privacy leaks', what: 'Personal details typed into AI tools may be stored or used for training.', guard: 'Never paste passwords, IDs, health info or other people’s data.' },
  { name: 'Bias & unfair decisions', what: 'Models can score people differently by gender, race or postcode.', guard: 'Keep a human in the loop for decisions that affect people’s lives.' },
  { name: 'Over-reliance', what: 'Letting AI think for you weakens the skills you are building.', guard: 'Use it as a coach, not a ghostwriter. Explain the answer in your own words.' },
  { name: 'Security & misuse', what: 'AI can be tricked by "prompt injection" or used to write malware and phishing.', guard: 'Treat AI output like any untrusted input and verify before acting.' },
  { name: 'Copyright & ownership', what: 'Who owns AI-generated work — and whose work trained it — is still being decided.', guard: 'Credit your tools, check licences, and follow your school or employer rules.' },
]

export function Risks() {
  return (
    <section id="risks" aria-labelledby="risks-heading" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <div className="flex flex-col gap-3 pb-10 md:flex-row md:items-end md:justify-between md:gap-10">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">The risks</p>
          <h2 id="risks-heading" className="font-display text-3xl font-bold tracking-tight text-balance md:text-5xl">
            Know the risk. Know the guardrail.
          </h2>
        </div>
        <p className="max-w-sm leading-relaxed text-muted-foreground">
          Every risk below comes with one habit you can start today.
        </p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-left">
          <thead className="hidden bg-foreground text-sm text-background md:table-header-group">
            <tr>
              <th scope="col" className="px-6 py-3 font-medium">Risk</th>
              <th scope="col" className="px-6 py-3 font-medium">What it looks like</th>
              <th scope="col" className="px-6 py-3 font-medium">Your guardrail</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {risks.map((r) => (
              <tr key={r.name} className="flex flex-col gap-2 px-5 py-5 md:table-row md:p-0">
                <th scope="row" className="font-display text-lg font-semibold md:px-6 md:py-5 md:align-top">
                  {r.name}
                </th>
                <td className="leading-relaxed text-muted-foreground md:px-6 md:py-5 md:align-top">{r.what}</td>
                <td className="leading-relaxed md:px-6 md:py-5 md:align-top">
                  <span className="sr-only md:hidden">Guardrail: </span>
                  <span className="border-l-0 font-medium text-primary">{r.guard}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
