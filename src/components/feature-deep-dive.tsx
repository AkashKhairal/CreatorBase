import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, DollarSign, FileText } from "lucide-react"

export function FeatureDeepDive() {
  const features = [
    {
      icon: Users,
      title: "Team & Project Management",
      bullets: [
        "Employee profiles, roles, departments",
        "Project kanban & recurring task support",
        "Activity logs & approvals"
      ]
    },
    {
      icon: DollarSign,
      title: "Finance & Revenue Tracking",
      bullets: [
        "Expense/revenue input and monthly P&L",
        "Salary/payroll import",
        "Budget vs actual monitoring"
      ]
    },
    {
      icon: FileText,
      title: "Content & Course Pipeline",
      bullets: [
        "YouTube & short-form planning",
        "Asset management + role assignment",
        "Course modules and lesson tracking"
      ]
    }
  ]

  return (
    <section className="py-20 px-4 bg-background relative overflow-hidden">
      {/* Sophisticated Background Gradients */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-gradient-to-br from-primary/6 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-tl from-primary/4 to-transparent rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-gradient-to-r from-primary/3 to-transparent rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-xl transition-all duration-500 hover:scale-105 relative overflow-hidden group border-0 bg-gradient-to-br from-background via-background to-muted/20">
              {/* Card Hover Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <CardHeader className="pb-4 relative z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <ul className="space-y-3">
                  {feature.bullets.map((bullet, bulletIndex) => (
                    <li key={bulletIndex} className="flex items-start space-x-3 group-hover:translate-x-1 transition-transform duration-300">
                      <div className="w-2 h-2 bg-gradient-to-br from-primary to-primary/70 rounded-full mt-2 flex-shrink-0 shadow-sm" />
                      <span className="text-muted-foreground group-hover:text-foreground/90 transition-colors duration-300">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
