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
    { name: 'logoOption1', component: Icons.logoOption1 },
    { name: 'logoOption2', component: Icons.logoOption2 },
    { name: 'logoOption3', component: Icons.logoOption3 },
    { name: 'logoOption4', component: Icons.logoOption4 },
    { name: 'logoOption5', component: Icons.logoOption5 },
    { name: 'logoOption6', component: Icons.logoOption6 },
    { name: 'logoOption7', component: Icons.logoOption7 },
    { name: 'logoOption8', component: Icons.logoOption8 },
  ];

  return (
    <div className="container mx-auto max-w-7xl px-4 py-16">
      <header className="mb-16 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Pioneering the Digital Future with Artificial Intelligence
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Our story of harnessing the power of AI to launch creative solutions that exceed expectations.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-16 md:grid-cols-3">
        <div className="md:col-span-2">
          <section className="mb-12">
            <h2 className="mb-4 text-3xl font-bold">Our Vision</h2>
            <p className="leading-relaxed text-muted-foreground">
              "Stars AI" was founded on a deep belief that artificial intelligence is the main driver of the next digital revolution. We don't just build websites or games; we design smart, integrated experiences that learn and evolve. We use the most powerful and modern AI engines to provide innovative solutions in web design, game development, and building e-commerce stores that offer a unique and personalized shopping experience. Our goal is to turn our clients' ideas into an advanced digital reality that redefines industry standards.
            </p>
          </section>

          <section>
            <h2 className="mb-6 text-3xl font-bold">Our Technical Expertise</h2>
            <div className="space-y-6">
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
          <Card>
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
      
      <section className="mt-16">
        <h2 className="mb-8 text-center text-3xl font-bold">اختر شعارك المفضل</h2>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-4">
          {logos.map((logo, index) => (
            <Card key={logo.name} className="flex flex-col items-center justify-center p-6 transition-shadow hover:shadow-lg">
              <logo.component className="h-24 w-24 text-primary" />
              <p className="mt-4 text-sm font-medium text-muted-foreground">شعار {index + 1}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
