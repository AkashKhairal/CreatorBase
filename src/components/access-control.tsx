import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Users, User } from "lucide-react"

export function AccessControl() {
  const roles = [
    {
      icon: Shield,
      title: "Admin",
      description: "Full access to all modules"
    },
    {
      icon: Users,
      title: "Manager", 
      description: "Access to team/project data"
    },
    {
      icon: User,
      title: "Contributor",
      description: "View & update own items"
    }
  ]

  return (
    <section className="py-20 px-4 bg-muted/30 relative overflow-hidden">
      {/* Strategic Background Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/6 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-gradient-to-tl from-primary/4 to-transparent rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary/3 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-6">
            Roles & Access
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            CreatorBase supports access control based on role (Admin, Manager, Employee). Each role has specific permissions tailored to their responsibilities.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((role, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-xl transition-all duration-500 hover:scale-105 relative overflow-hidden group border-0 bg-gradient-to-br from-background via-background to-muted/20">
              {/* Card Hover Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <CardHeader className="pb-4 relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                  <role.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors duration-300">{role.title}</CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-muted-foreground group-hover:text-foreground/90 transition-colors duration-300">
                  {role.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
