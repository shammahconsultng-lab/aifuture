import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Tracks } from '@/components/tracks'
import { HistoryTimeline } from '@/components/history-timeline'
import { ProsCons } from '@/components/pros-cons'
import { Risks } from '@/components/risks'
import { UseCaseMatcher } from '@/components/use-case-matcher'
import { Register } from '@/components/register'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Tracks />
        <HistoryTimeline />
        <ProsCons />
        <Risks />
        <UseCaseMatcher />
        <Register />
      </main>
      <SiteFooter />
    </>
  )
}
