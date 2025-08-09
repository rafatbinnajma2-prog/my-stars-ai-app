import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { skills } from "@/lib/data";
import type { Metadata } from 'next';
import { Icons } from "@/components/icons";

export const metadata: Metadata = {
  title: 'About Us | Stars AI',
  description: 'Learn about our vision, expertise, and how we use AI to build the next generation of websites, games, and e-commerce stores.',
};

export default function AboutPage() {
  const logos = [
    { component: Icons['logo-1'], name: 'Logo 1' },
    { component: Icons['logo-2'], name: 'Logo 2' },
    { component: Icons['logo-3'], name: 'Logo 3' },
    { component: Icons['logo-4'], name: 'Logo 4' },
    { component: Icons['logo-5'], name: 'Logo 5' },
    { component: Icons['logo-6'], name: 'Logo 6' },
    { component: Icons['logo-7'], name: 'Logo 7' },
    { component: Icons['logo-8'], name: 'Logo 8' },
  ];

  return (
    <div className="container mx-auto max-w-7xl px-4 py-16">
      <header className="mb-16 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl animate-fade-in-down">
          Pioneering the Digital Future with Artificial Intelligence
        </h1>
        <p className="mt-4 text-lg text-muted-foreground animate-fade-in-down [animation-delay:200ms]">
          Our story of harnessing the power of AI to launch creative solutions that exceed expectations.
        </p>
      </header>

      <section className="mb-16">
        <h2 className="mb-8 text-center text-3xl font-bold animate-fade-in-down">اختر شعارك المفضل</h2>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {logos.map((logo, index) => (
            <Card key={index} className="flex flex-col items-center justify-center p-6 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
              <logo.component className="h-24 w-24 text-primary" />
              <p className="mt-4 font-semibold">{logo.name}</p>
            </Card>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-16 md:grid-cols-3">
        <div className="md:col-span-2">
          <section className="mb-12">
            <h2 className="mb-4 text-3xl font-bold animate-fade-in">Our Vision</h2>
            <p className="leading-relaxed text-muted-foreground animate-fade-in [animation-delay:200ms]">
              "Stars AI" was founded on a deep belief that artificial intelligence is the main driver of the next digital revolution. We don't just build websites or games; we design smart, integrated experiences that learn and evolve. We use the most powerful and modern AI engines to provide innovative solutions in web design, game development, and building e-commerce stores that offer a unique and personalized shopping experience. Our goal is to turn our clients' ideas into an advanced digital reality that redefines industry standards.
            </p>
          </section>

          <section>
            <h2 className="mb-6 text-3xl font-bold animate-fade-in">Our Technical Expertise</h2>
            <div className="space-y-6 animate-fade-in [animation-delay:200ms]">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-2 flex justify-between">
                    <h3 className="font-medium">{skill.name}</h3>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} aria-label={`${skill.name} proficiency`} />
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside>
          <Card className="animate-fade-in-up">
            <CardHeader>
              <CardTitle>Our Academic Specialization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p><strong>Master's in Artificial Intelligence</strong> - Future University, 2022</p>
              <p><strong>Certified in Large Language Model (LLM) Development</strong> - 2023</p>
              <p><strong>Certificate in AI-Enhanced Game Experience Design</strong> - 2024</p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
