import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative h-screen flex items-end justify-start overflow-hidden">
      {/* Interactive Animation Background - Designated div for future animation */}
      <div 
        id="interactive-animation-background"
        className="absolute inset-0 z-0 bg-gradient-to-br from-background via-background/95 to-primary/5"
        aria-label="Interactive animation background container for future unicorn.audio-style animations"
      />
      
      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-4xl">
          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-8">
            YOUR SIDE-HUSTLE HQ.
          </h1>
          
          {/* CTA Button */}
          <Button size="lg" className="text-lg px-8 py-6 h-auto">
            Start Building
          </Button>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-1/2 right-0 w-1/3 h-1/3 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
    </section>
  )
}
