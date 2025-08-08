import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Palette, Rocket, Lightbulb, TrendingUp, Users } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'الرئيسية | مطور ومصمم مواقع',
  description: 'أهلاً بك في عالمي الرقمي. أنا هنا لمساعدتك في تحويل فكرتك إلى واقع ملموس من خلال تطوير وتصميم مواقع وتطبيقات ويب استثنائية.',
};

export default function Home() {
  const strengths = [
    {
      icon: <Lightbulb className="h-10 w-10 text-primary" />,
      title: "خبرة متخصصة",
      description: "أمتلك سنوات من الخبرة في بناء حلول برمجية مبتكرة تلبي احتياجات عملائي بدقة."
    },
    {
      icon: <TrendingUp className="h-10 w-10 text-primary" />,
      title: "جودة واحترافية",
      description: "ألتزم بأعلى معايير الجودة في كل مشروع، مع التركيز على كتابة كود نظيف وقابل للتطوير."
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: "تواصل فعال",
      description: "أؤمن بأهمية التواصل المستمر والشفاف مع العميل لضمان تحقيق رؤيته بنجاح."
    }
  ];

  return (
    <div className="flex flex-col">
      <section className="w-full bg-secondary/30">
        <div className="container mx-auto max-w-7xl px-4 py-24 md:py-32">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="space-y-6 text-center md:text-right">
              <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                أهلاً بك في عالمي الرقمي
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                أنا هنا لمساعدتك في تحويل فكرتك إلى واقع ملموس من خلال تطوير وتصميم مواقع وتطبيقات ويب استثنائية.
              </p>
              <Button asChild size="lg" className="mt-4">
                <Link href="/contact">تواصل معي الآن</Link>
              </Button>
            </div>
            <div className="order-first flex justify-center md:order-last">
              <Image
                src="https://placehold.co/500x500.png"
                alt="صورة احترافية لمطور"
                width={500}
                height={500}
                priority
                className="h-80 w-80 rounded-full object-cover shadow-2xl md:h-[400px] md:w-[400px]"
                data-ai-hint="professional portrait developer"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-20 md:py-28">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">لماذا تختارني؟</h2>
            <p className="mt-4 text-lg text-muted-foreground">أقدم لك مزيجاً من الخبرة التقنية، الالتزام بالجودة، والتواصل الفعّال.</p>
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
