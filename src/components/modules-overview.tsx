import { Check } from "lucide-react"

export function ModulesOverview() {
  const modules = [
    {
      title: "Team & HR Management",
      description: "Keep track of people, roles, attendance, onboarding and payroll."
    },
    {
      title: "Project & Task Management", 
      description: "Plan projects, assign tasks, track progress and deadlines."
    },
    {
      title: "Finance & Budgeting",
      description: "Track expenses, income, salary payouts and monthly profit."
    },
    {
      title: "Content & Course Operations",
      description: "Plan YouTube videos, shorts and courses with approval workflows."
    },
    {
      title: "Analytics & Reporting",
      description: "Get actionable insights and performance dashboards across all modules."
    }
  ]

  return (
    <section className="py-20 px-4 bg-muted/30 relative overflow-hidden">
      {/* Strategic Background Gradients */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gradient-to-r from-primary/8 to-transparent rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-l from-primary/6 to-transparent rounded-full blur-3xl" />
      <div className="absolute top-0 right-1/3 w-64 h-64 bg-primary/4 rounded-full blur-3xl" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Description */}
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Modules Included
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              CreatorBase offers plug-and-play modules curated for tech + content-driven side-hustles.
            </p>
          </div>

          {/* Right Column - Modules List */}
          <div className="space-y-6">
            {modules.map((module, index) => (
              <div key={index} className="flex items-start space-x-4 group hover:translate-x-2 transition-transform duration-300">
                <div className="w-6 h-6 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                  <Check className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                    {module.title}
                  </h3>
                  <p className="text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
                    {module.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
