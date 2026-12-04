import { FeaturesBento } from '@/components/features-bento'
import { Hero } from '@/components/hero'
import { HowToJoin } from '@/components/how-to-join'
import { RoleShowcase } from '@/components/role-showcase'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { StatusStrip } from '@/components/status-strip'
import { getServerStatus } from '@/lib/fivem'

export default async function Page() {
  const status = await getServerStatus()

  return (
    <>
      <SiteHeader />
      <main>
        <Hero playersOnline={status.players} />
        <StatusStrip status={status} />
        <RoleShowcase />
        <FeaturesBento />
        <HowToJoin />
      </main>
      <SiteFooter />
    </>
  )
}
