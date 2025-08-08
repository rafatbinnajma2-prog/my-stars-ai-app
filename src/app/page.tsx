import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Palette, Rocket } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'الرئيسية | واحتي الرقمية',
  description: 'مطور برامج ومصمم واجهات مبتكر، متخصص في بناء تجارب رقمية فريدة.',
};

export default function Home() {
  const skills = [
    {
      icon: <Code className="h-10 w-10 text-primary" />,
      title: "تطوير الويب",
      description: "بناء تطبيقات ويب حديثة وسريعة الاستجابة باستخدام أحدث التقنيات."
    },
    {
      icon: <Palette className="h-10 w-10 text-primary" />,
      title: "تصميم الواجهات",
      description: "تصميم واجهات مستخدم جذابة وسهلة الاستخدام تركز على تجربة المستخدم."
    },
    {
      icon: <Rocket className="h-10 w-10 text-primary" />,
      title: "تحسين الأداء",
      description: "تحسين سرعة وأداء المواقع لتحقيق أفضل النتائج في محركات البحث."
    }
  ];

  return (
    <div className="flex flex-col">
      <section className="w-full bg-secondary/30">
        <div className="container mx-auto max-w-7xl px-4 py-24 md:py-32">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="space-y-6 text-center md:text-right">
              <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                مطور برامج مبتكر
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                أهلاً بك في واحتي الرقمية، حيث أحول الأفكار إلى حلول برمجية أنيقة وفعالة.
              </p>
              <Button asChild size="lg" className="mt-4">
                <Link href="/portfolio">اكتشف أعمالي</Link>
              </Button>
            </div>
            <div className="order-first flex justify-center md:order-last">
              <Image
                src="https://placehold.co/500x500.png"
                alt="صورة شخصية"
                width={500}
                height={500}
                priority
                className="h-80 w-80 rounded-full object-cover shadow-2xl md:h-[400px] md:w-[400px]"
                data-ai-hint="professional portrait"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-20 md:py-28">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">نظرة عامة على مهاراتي</h2>
            <p className="mt-4 text-lg text-muted-foreground">أبرز التقنيات والخدمات التي أتقنها وأقدمها.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {skills.map((skill, index) => (
              <Card key={index} className="transform-gpu text-center transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
                <CardHeader className="items-center">
                  {skill.icon}
                </CardHeader>
                <CardContent>
                  <CardTitle className="mb-2 font-headline text-xl">{skill.title}</CardTitle>
                  <p className="text-muted-foreground">{skill.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
