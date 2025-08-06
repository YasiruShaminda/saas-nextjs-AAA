import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const plans = [
  { 
    name: "Starter",
    price: "$49",
    description: "For small teams and startups.",
    features: ["1,000 Subscribers", "10 Organizations", "Standard Support"],
    isCurrent: false,
    cta: "Upgrade to Starter"
  },
  { 
    name: "Business",
    price: "$199",
    description: "For growing businesses.",
    features: ["10,000 Subscribers", "100 Organizations", "Priority Support", "API Access"],
    isCurrent: true,
    cta: "Manage Plan"
  },
  { 
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale deployments.",
    features: ["Unlimited Subscribers", "Unlimited Organizations", "Dedicated Support", "SLA"],
    isCurrent: false,
    cta: "Contact Sales"
  },
];


export default function BillingPage() {
  return (
    <div className="flex flex-col gap-8">
       <div>
        <h1 className="text-3xl font-bold tracking-tighter font-headline">Billing</h1>
        <p className="text-muted-foreground">Manage your subscription and billing details.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name} className={`flex flex-col bg-card/50 backdrop-blur-lg border-white/10 shadow-lg ${plan.isCurrent ? 'border-primary shadow-primary/20' : ''}`}>
            <CardHeader>
              <div className="flex justify-between items-baseline">
                <CardTitle className="font-headline text-2xl">{plan.name}</CardTitle>
                {plan.isCurrent && <div className="text-xs font-semibold tracking-wider uppercase text-primary">Current Plan</div>}
              </div>
              <p className="text-4xl font-bold font-headline">{plan.price}<span className="text-lg font-normal text-muted-foreground">/mo</span></p>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={plan.isCurrent ? "outline" : "default"}>
                {plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
