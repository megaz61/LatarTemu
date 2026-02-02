import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import MenuHighlights from '@/components/MenuHighlights'
import TheSpace from '@/components/TheSpace'
import LocationFooter from '@/components/LocationFooter'

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <MenuHighlights />
      <TheSpace />
      <LocationFooter />
    </div>
  )
}
