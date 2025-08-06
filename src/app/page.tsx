import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Users, Wifi } from "lucide-react"

const kpiData = [
  {
    title: "Organizations",
    value: "124",
    change: "+15.2%",
    icon: Building2,
    iconColor: "text-primary",
  },
  {
    title: "Subscribers",
    value: "10,832",
    change: "+8.5%",
    icon: Users,
    iconColor: "text-accent",
  },
  {
    title: "System Status",
    value: "All Systems Go",
    change: "99.99% Uptime",
    icon: Wifi,
    iconColor: "text-green-500",
  },
]

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tighter font-headline">Welcome Back</h1>
        <p className="text-muted-foreground">Here's a snapshot of your AAA SaaS platform.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {kpiData.map((kpi) => (
          <Card key={kpi.title} className="bg-card/50 backdrop-blur-lg border-white/10 shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
              <kpi.icon className={`h-5 w-5 ${kpi.iconColor}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-headline">{kpi.value}</div>
              <p className="text-xs text-muted-foreground">{kpi.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
         <Card className="bg-card/50 backdrop-blur-lg border-white/10 shadow-lg">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-3 text-accent" />
                <p className="text-sm">New subscriber <span className="font-semibold">alex@email.com</span> added to <span className="font-semibold">Stark Industries</span>.</p>
                <p className="ml-auto text-xs text-muted-foreground">2m ago</p>
              </div>
              <div className="flex items-center">
                <Building2 className="w-4 h-4 mr-3 text-primary" />
                <p className="text-sm">Organization <span className="font-semibold">Wayne Enterprises</span> updated billing plan.</p>
                <p className="ml-auto text-xs text-muted-foreground">1h ago</p>
              </div>
              <div className="flex items-center">
                <Wifi className="w-4 h-4 mr-3 text-green-500" />
                <p className="text-sm">RADIUS client <span className="font-semibold">192.168.1.100</span> connected.</p>
                <p className="ml-auto text-xs text-muted-foreground">3h ago</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-lg border-white/10 shadow-lg">
          <CardHeader>
            <CardTitle>Quick Links</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <a href="/organizations" className="p-4 text-center transition-all duration-300 border rounded-lg bg-card/50 border-white/10 hover:bg-white/10 hover:shadow-xl">
              <Building2 className="w-8 h-8 mx-auto mb-2 text-primary" />
              <span className="text-sm font-medium">Manage Organizations</span>
            </a>
            <a href="/subscribers" className="p-4 text-center transition-all duration-300 border rounded-lg bg-card/50 border-white/10 hover:bg-white/10 hover:shadow-xl">
              <Users className="w-8 h-8 mx-auto mb-2 text-accent" />
              <span className="text-sm font-medium">Manage Subscribers</span>
            </a>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
