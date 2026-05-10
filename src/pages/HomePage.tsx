import { Hero } from '@/components/home/Hero'
import { FeaturedCategories } from '@/components/home/FeaturedCategories'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { WhatsAppCTA } from '@/components/home/WhatsAppCTA'
import { StoreInfo } from '@/components/home/StoreInfo'

export function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedCategories />
      <FeaturedProducts />
      <WhatsAppCTA />
      <StoreInfo />
    </main>
  )
}
