import { FeaturesBento } from '@/components/features-bento'
import { Hero } from '@/components/hero'
import { HowToJoin } from '@/components/how-to-join'
import { RoleShowcase } from '@/components/role-showcase'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { StatusStrip } from '@/components/status-strip'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <StatusStrip />
        <RoleShowcase />
        <FeaturesBento />
        <HowToJoin />
      </main>
      <SiteFooter />
    </>
  )
}
