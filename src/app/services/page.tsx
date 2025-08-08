import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { services, pricingTiers, faqs } from "@/lib/data";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'خدماتنا | رواد الذكاء',
  description: 'اكتشف خدماتنا المتطورة في تصميم وتطوير المواقع، الألعاب، والمتاجر الإلكترونية باستخدام أحدث محركات الذكاء الاصطناعي.',
};

export default function ServicesPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-16">
      <header className="mb-16 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          حلول ذكية لأعمالك
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          نقدم خدمات تصميم وتطوير تعتمد على الذكاء الاصطناعي لإطلاق العنان لإمكانيات مشروعك.
        </p>
      </header>

      <section id="services" className="mb-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="pricing" className="mb-20">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">باقاتنا الذكية</h2>
          <p className="mt-4 text-lg text-muted-foreground">خيارات مرنة ومصممة لتناسب المشاريع التي تسعى للريادة والابتكار.</p>
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className="flex flex-col">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{tier.name}</CardTitle>
                <CardDescription className="text-3xl font-bold text-primary">{tier.price}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                {tier.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button className="w-full">اختر الباقة</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section id="faq">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">أسئلة شائعة</h2>
          <p className="mt-4 text-lg text-muted-foreground">إجابات لاستفساراتكم حول خدماتنا المعتمدة على الذكاء الاصطناعي.</p>
        </div>
        <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-right">{faq.question}</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
