import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PlusCircle, Cpu, Zap, Gem } from "lucide-react";

const profiles = [
  { name: "Bronze Tier", description: "Basic access with speed caps.", icon: Cpu, attributes: ["5 Mbps Down", "1 Mbps Up", "1 Device"] },
  { name: "Silver Tier", description: "Standard access for most users.", icon: Zap, attributes: ["25 Mbps Down", "5 Mbps Up", "5 Devices"] },
  { name: "Gold Tier", description: "Premium access with high speeds.", icon: Gem, attributes: ["100 Mbps Down", "20 Mbps Up", "Unlimited Devices"] },
  { name: "Guest Access", description: "Limited time guest access.", icon: Cpu, attributes: ["2 Mbps Down", "1 Mbps Up", "2 Hour Session"] },
];

export default function ProfilesPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter font-headline">Radius Profiles</h1>
          <p className="text-muted-foreground">Define and customize profiles for subscriber groups.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2" />
          Create Profile
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {profiles.map((profile) => (
          <Card key={profile.name} className="flex flex-col bg-card/50 backdrop-blur-lg border-white/10 shadow-lg hover:shadow-primary/20 hover:border-primary/50 transition-all duration-300">
            <CardHeader>
              <div className="flex items-center gap-4">
                 <div className="p-3 rounded-lg bg-primary/10">
                    <profile.icon className="w-6 h-6 text-primary" />
                 </div>
                 <div>
                    <CardTitle className="font-headline">{profile.name}</CardTitle>
                    <CardDescription>{profile.description}</CardDescription>
                 </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-2 text-sm text-muted-foreground">
                {profile.attributes.map(attr => (
                  <li key={attr} className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-accent"/>
                    <span>{attr}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <div className="p-6 pt-0">
                <Button variant="outline" className="w-full">Customize</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
