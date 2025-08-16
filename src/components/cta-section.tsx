import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Sophisticated Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/90" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-white/8 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="container mx-auto max-w-4xl text-center relative z-10">
        <h2 className="text-4xl font-bold mb-6 text-primary-foreground">
          Start managing your side-hustle like a pro.
        </h2>
        <p className="text-xl mb-8 text-primary-foreground/90">
          No more spreadsheets or scattered tools. Bring everything under one dashboard.
        </p>
        <Button 
          size="lg" 
          variant="secondary" 
          className="text-lg px-8 py-6 h-auto bg-background text-foreground hover:bg-background/90 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
        >
          Get Started for Free
        </Button>
      </div>
    </section>
  )
}
