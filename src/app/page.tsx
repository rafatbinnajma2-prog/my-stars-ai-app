import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Gamepad2, Store } from "lucide-react";
import type { Metadata } from 'next';
import { Icons } from "@/components/icons";
import Link from "next/link";

export const metadata: Metadata = {
  title: 'Stars AI | تصميم المواقع، الألعاب، والمتاجر الإلكترونية بالذكاء الاصطناعي',
  description: 'نستخدم أقوى وأحدث محركات الذكاء الاصطناعي لتصميم وتطوير مواقع ويب، ألعاب، ومتاجر إلكترونية مبتكرة.',
};

export default function Home() {
  const strengths = [
    {
      icon: <BrainCircuit className="h-10 w-10 text-primary" />,
      title: "محركات ذكاء اصطناعي متقدمة",
      description: "نستخدم أحدث نماذج ومحركات الذكاء الاصطناعي لبناء حلول ديناميكية وذكية تتفوق على الحلول التقليدية."
    },
    {
      icon: <Gamepad2 className="h-10 w-10 text-primary" />,
      title: "تجارب ألعاب غامرة",
      description: "نصمم ألعابًا فريدة بسلوك شخصيات ذكي، عوالم ديناميكية، وتحديات تتكيف مع أسلوب لعبك بفضل الذكاء الاصطناعي."
    },
    {
      icon: <Store className="h-10 w-10 text-primary" />,
      title: "متاجر إلكترونية ذكية",
      description: "نطور متاجر إلكترونية تقدم توصيات منتجات مخصصة، بحث ذكي، وتجربة تسوق فريدة لكل مستخدم."
    }
  ];

  return (
    <div className="flex flex-col">
      <section className="w-full bg-background dark:bg-transparent">
        <div className="container mx-auto max-w-7xl px-4 py-24 md:py-32">
          <div className="grid grid-cols-1 items-center gap-12">
            <div className="space-y-6 text-center md:text-right">
              <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl animate-fade-in-down">
                نصمم المستقبل الرقمي بالذكاء الاصطناعي
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl animate-fade-in-down [animation-delay:200ms]">
                نحن متخصصون في بناء المواقع، الألعاب، والمتاجر الإلكترونية المبتكرة، مدعومة بأقوى وأحدث محركات الذكاء الاصطناعي.
              </p>
              <Button asChild size="lg" className="mt-4 animate-fade-in-up">
                <Link href="/contact">ابدأ مشروعك معنا</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-20 md:py-28">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl animate-fade-in-down">لماذا تختار "Stars AI"؟</h2>
            <p className="mt-4 text-lg text-muted-foreground animate-fade-in-down [animation-delay:200ms]">نحن ندمج الإبداع مع أحدث تقنيات الذكاء الاصطناعي لتحقيق نتائج استثنائية.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {strengths.map((strength, index) => (
              <Card key={index} className="transform-gpu text-center transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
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
