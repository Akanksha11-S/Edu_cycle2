"use client";

import { Card, CardContent } from "@/components/ui/card";
import { PenSquare, Percent, MapPin, Coffee } from "lucide-react";
import { Button } from "../ui/button";

function AdCard({
  icon,
  title,
  description,
  address,
  discount,
  coupon,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  address: string;
  discount: string;
  coupon: string;
}) {
  return (
    <Card className="bg-card/70 border-dashed w-full">
      <CardContent className="p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="hidden sm:block">{icon}</div>
          <div className="flex-grow">
            <h3 className="font-headline font-semibold text-primary">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
            <Button
              asChild
              variant="link"
              className="inline-flex items-center p-0 h-auto text-primary text-xs hover:underline"
            >
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin className="h-3 w-3 mr-1" />
                {address}
              </a>
            </Button>
          </div>
          <div className="flex-shrink-0 text-center bg-accent/20 p-2 rounded-lg border border-accent/50 w-full sm:w-auto mt-2 sm:mt-0">
            <div className="flex items-center justify-center text-accent-foreground font-bold">
              <span className="text-2xl">{discount}</span>
              <Percent className="h-5 w-5 ml-0.5" />
            </div>
            <p className="text-xs text-accent-foreground/80 font-medium">OFF</p>
            <p className="mt-1 text-xs font-mono bg-accent/80 text-accent-foreground px-1.5 py-0.5 rounded">{coupon}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function Advertisement() {
  const ads = [
    {
      id: "ad-1",
      icon: <PenSquare className="h-10 w-10 text-primary" />,
      title: "Goodluck Stationary Shop",
      description: "Your one-stop for all student needs! Pencils, notebooks, art supplies, and more.",
      address: "Opp. Main Library, Campus Rd.",
      discount: "10",
      coupon: "CAMPUS10",
    },
    {
      id: "ad-2",
      icon: <Coffee className="h-10 w-10 text-primary" />,
      title: "Relish Cafe",
      description: "The perfect spot to relax and recharge. Enjoy our specialty coffees and snacks.",
      address: "Next to Central Library",
      discount: "15",
      coupon: "STUDENT15",
    },
  ];
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {ads.map((ad) => (
        <AdCard
          key={ad.id}
          icon={ad.icon}
          title={ad.title}
          description={ad.description}
          address={ad.address}
          discount={ad.discount}
          coupon={ad.coupon}
        />
      ))}
    </div>
  );
}
