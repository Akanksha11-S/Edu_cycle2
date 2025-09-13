import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Users, MessageCircle } from "lucide-react";

const safetyTips = [
  {
    icon: Users,
    title: "Meet in Public",
    description: "Always arrange to meet in a well-lit, public place on campus, like the library, student center, or a busy cafe. Avoid meeting in secluded areas or private residences."
  },
  {
    icon: ShieldCheck,
    title: "Use Secure Payments",
    description: "Use secure peer-to-peer payment apps (like Venmo, PayPal, or Cash App). Avoid carrying large amounts of cash. Never share your personal financial information."
  },
  {
    icon: MessageCircle,
    title: "Communicate on the Platform",
    description: "While we allow email for initial contact, be cautious. Don't share unnecessary personal information like your phone number or home address until you are comfortable."
  },
  {
    icon: ShieldCheck,
    title: "Inspect Before You Buy",
    description: "Thoroughly inspect the item before you complete the payment. Make sure it matches the description and is in the condition you expect."
  },
  {
    icon: Users,
    title: "Bring a Friend",
    description: "If possible, bring a friend with you when you meet a buyer or seller. There's safety in numbers."
  },
  {
    icon: MessageCircle,
    title: "Trust Your Instincts",
    description: "If something feels off about a buyer, seller, or the transaction, it's okay to walk away. Your safety is the top priority."
  }
];


export default function SafetyPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-left mb-8">
        <h1 className="text-4xl font-headline font-bold text-primary">Safety Measures</h1>
        <p className="mt-2 text-lg text-muted-foreground">Your guide to safe and secure transactions on EduCycle.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {safetyTips.map((tip, index) => (
           <Card key={index} className="flex items-start p-4">
            <tip.icon className="h-8 w-8 text-primary flex-shrink-0 mr-4 mt-1" />
            <div>
              <h3 className="font-headline font-semibold text-lg">{tip.title}</h3>
              <p className="text-muted-foreground text-sm">{tip.description}</p>
            </div>
           </Card>
        ))}
      </div>
    </div>
  );
}
