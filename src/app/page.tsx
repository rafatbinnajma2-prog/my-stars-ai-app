import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Gamepad2, Store } from "lucide-react";
import type { Metadata } from 'next';
import { Icons } from "@/components/icons";
import Link from "next/link";

export const metadata: Metadata = {
  title: 'Stars AI | Designing the Digital Future with AI',
  description: 'We are experts in designing and developing websites, games, and e-commerce stores using the most powerful AI engines to achieve exceptional results.',
};

export default function Home() {
  const strengths = [
    {
      icon: <BrainCircuit className="h-10 w-10 text-primary" />,
      title: "Advanced AI Engines",
      description: "We use the latest AI models and engines to build dynamic and intelligent solutions that surpass traditional ones."
    },
    {
      icon: <Gamepad2 className="h-10 w-10 text-primary" />,
      title: "Immersive Gaming Experiences",
      description: "We design unique games with intelligent character behavior, dynamic worlds, and challenges that adapt to your play style thanks to AI."
    },
    {
      icon: <Store className="h-10 w-10 text-primary" />,
      title: "Smart E-commerce Stores",
      description: "We develop e-commerce stores that offer personalized product recommendations, smart search, and a unique shopping experience for each user."
    }
  ];

  return (
    <div className="flex flex-col">
      <section className="w-full bg-secondary/30">
        <div className="container mx-auto max-w-7xl px-4 py-24 md:py-32">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="space-y-6 text-center md:text-right">
              <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                We Design the Digital Future with Artificial Intelligence
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                We specialize in building innovative websites, games, and e-commerce stores, powered by the strongest and latest AI engines.
              </p>
              <Button asChild size="lg" className="mt-4">
                <Link href="/contact">Start Your Project With Us</Link>
              </Button>
            </div>
            <div className="order-first flex justify-center md:order-last">
              <Icons.logo3 className="h-80 w-80 text-primary shadow-2xl md:h-[400px] md:w-[400px]" />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-20 md:py-28">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Why Choose "Stars AI"?</h2>
            <p className="mt-4 text-lg text-muted-foreground">We merge creativity with the latest AI technologies to achieve exceptional results.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {strengths.map((strength, index) => (
              <Card key={index} className="transform-gpu text-center transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
                <CardHeader className="items-center">
                  {strength.icon}
                </CardHeader>
                <CardContent>
                  <CardTitle className="mb-2 font-headline text-xl">{strength.title}</CardTitle>
                  <p className="text-muted-foreground">{strength.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
