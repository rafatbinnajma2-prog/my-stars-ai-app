import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Gamepad2, Store } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'رواد الذكاء | نصمم المستقبل الرقمي بالذكاء الاصطناعي',
  description: 'نحن خبراء في تصميم وتطوير المواقع، الألعاب، والمتاجر الإلكترونية باستخدام أقوى محركات الذكاء الاصطناعي لتحقيق نتائج استثنائية.',
};

export default function Home() {
  const strengths = [
    {
      icon: <BrainCircuit className="h-10 w-10 text-primary" />,
      title: "محركات AI متطورة",
      description: "نستخدم أحدث نماذج ومحركات الذكاء الاصطناعي لبناء حلول ديناميكية وذكية تتجاوز الحلول التقليدية."
    },
    {
      icon: <Gamepad2 className="h-10 w-10 text-primary" />,
      title: "تجارب ألعاب غامرة",
      description: "نصمم ألعابًا فريدة مع سلوك شخصيات ذكي، عوالم متغيرة، وتحديات تتكيف مع أسلوب لعبك بفضل الذكاء الاصطناعي."
    },
    {
      icon: <Store className="h-10 w-10 text-primary" />,
      title: "متاجر إلكترونية ذكية",
      description: "نطور متاجر إلكترونية تقدم توصيات منتجات مخصصة، بحث ذكي، وتجربة تسوق فريدة لكل مستخدم."
    }
  ];

  return (
    <div className="flex flex-col">
      <section className="w-full bg-secondary/30">
        <div className="container mx-auto max-w-7xl px-4 py-24 md:py-32">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="space-y-6 text-center md:text-right">
              <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                نصمم المستقبل الرقمي بالذكاء الاصطناعي
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                نحن متخصصون في بناء مواقع، ألعاب، ومتاجر إلكترونية مبتكرة، مدعومة بأقوى وأحدث محركات الذكاء الاصطناعي.
              </p>
              <Button asChild size="lg" className="mt-4">
                <Link href="/contact">ابدأ مشروعك معنا</Link>
              </Button>
            </div>
            <div className="order-first flex justify-center md:order-last">
              <Image
                src="https://placehold.co/500x500.png"
                alt="تمثيل للذكاء الاصطناعي والابتكار"
                width={500}
                height={500}
                priority
                className="h-80 w-80 rounded-full object-cover shadow-2xl md:h-[400px] md:w-[400px]"
                data-ai-hint="AI innovation abstract"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-20 md:py-28">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">لماذا تختار "رواد الذكاء"؟</h2>
            <p className="mt-4 text-lg text-muted-foreground">نحن ندمج الإبداع مع أحدث تقنيات الذكاء الاصطناعي لتحقيق نتائج استثنائية.</p>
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
