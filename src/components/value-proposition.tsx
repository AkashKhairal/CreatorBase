"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Users, Clock, Zap } from "lucide-react"
import { useEffect, useState } from "react"

export function ValueProposition() {
  const [activeIndex, setActiveIndex] = useState<number>(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight
      const sectionTop = document.getElementById('value-proposition')?.offsetTop || 0
      const sectionHeight = document.getElementById('value-proposition')?.offsetHeight || 0
      
      // Calculate which accordion item should be active based on scroll position
      const relativeScroll = scrollPosition - sectionTop
      const itemHeight = sectionHeight / 3
      
      if (relativeScroll < itemHeight) {
        setActiveIndex(0)
      } else if (relativeScroll < itemHeight * 2) {
        setActiveIndex(1)
      } else {
        setActiveIndex(2)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const accordionItems = [
    {
      value: "item-1",
      icon: Users,
      title: "All-in-One Dashboard",
      content: "Manage your team, tasks, finances and content pipeline — all in a single place instead of using 5 different tools."
    },
    {
      value: "item-2", 
      icon: Clock,
      title: "Made for Busy Professionals",
      content: "Designed specifically for 9-to-5 working professionals who run side-hustles in the evenings and weekends. No learning curve — everything is streamlined and minimal."
    },
    {
      value: "item-3",
      icon: Zap,
      title: "Modular & Scalable", 
      content: "Start simple and activate modules as your side-hustle grows. CreatorBase scales with you from solo creator to small team."
    }
  ]

  return (
    <section id="value-proposition" className="relative overflow-hidden">
      {/* Parallax Background with Subtle Motion */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/4 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/3 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '12s' }} />
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/2 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s' }} />
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Section Title */}
        <div className="text-center py-20">
          <h2 className="text-4xl font-bold text-foreground mb-6">
            Why CreatorBase?
          </h2>
        </div>

        {/* Accordion Section */}
        <div className="min-h-[270vh] relative">
          {accordionItems.map((item, index) => (
            <div 
              key={item.value}
              className="min-h-[90vh] flex items-center justify-center py-20"
            >
              <div className="w-full max-w-3xl">
                <Accordion 
                  type="single" 
                  collapsible 
                  value={activeIndex === index ? item.value : undefined}
                  className="w-full"
                >
                  <AccordionItem value={item.value} className="border-0">
                    <AccordionTrigger className="hover:no-underline group">
                      <div className="flex items-center space-x-6 w-full text-left">
                        <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center shadow-2xl group-hover:shadow-primary/20 transition-all duration-500">
                          <item.icon className="w-10 h-10 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-8">
                      <div className="pl-26">
                        <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                          {item.content}
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
