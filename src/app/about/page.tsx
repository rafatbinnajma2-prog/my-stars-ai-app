import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { skills } from "@/lib/data";
import type { Metadata } from 'next';
import { Icons } from "@/components/icons";

export const metadata: Metadata = {
  title: 'من نحن | رواد الذكاء',
  description: 'تعرف على رؤيتنا، خبراتنا، وكيف نستخدم الذكاء الاصطناعي لبناء الجيل القادم من المواقع، الألعاب، والمتاجر الإلكترونية.',
};

export default function AboutPage() {
  const logos = [
    { component: Icons.logo, name: 'الشعار الأصلي' },
    { component: Icons.logo2, name: 'العقل الإلكتروني' },
    { component: Icons.logo3, name: 'النواة الرقمية' },
    { component: Icons.logo4, name: 'البصمة الذكية' },
  ];

  return (
    <div className="container mx-auto max-w-7xl px-4 py-16">
      <header className="mb-16 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          رواد بناء المستقبل الرقمي بالذكاء الاصطناعي
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          قصتنا في تسخير قوة الذكاء الاصطناعي لإطلاق حلول إبداعية تتجاوز التوقعات.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-16 md:grid-cols-3">
        <div className="md:col-span-2">
          <section className="mb-12">
            <h2 className="mb-4 text-3xl font-bold">رؤيتنا</h2>
            <p className="leading-relaxed text-muted-foreground">
              تأسست "رواد الذكاء" على إيمان عميق بأن الذكاء الاصطناعي هو المحرك الأساسي للثورة الرقمية القادمة. نحن لا نكتفي ببناء مواقع أو ألعاب، بل نصمم تجارب ذكية ومتكاملة تتعلم وتتطور. نستخدم أقوى وأحدث المحركات التي تدعم الذكاء الاصطناعي لتقديم حلول مبتكرة في تصميم المواقع، تطوير الألعاب، وبناء المتاجر الإلكترونية التي تقدم تجربة تسوق فريدة ومخصصة. هدفنا هو تحويل أفكار عملائنا إلى واقع رقمي متطور يعيد تعريف معايير الصناعة.
            </p>
          </section>

          <section>
            <h2 className="mb-6 text-3xl font-bold">خبراتنا التقنية</h2>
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
          <Image
            src="https://placehold.co/400x500.png"
            alt="فريق يعمل على تقنيات الذكاء الاصطناعي"
            width={400}
            height={500}
            className="mb-8 rounded-lg object-cover shadow-lg"
            data-ai-hint="AI development team"
          />
          <Card>
            <CardHeader>
              <CardTitle>تخصصنا الأكاديمي</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p><strong>ماجستير في الذكاء الاصطناعي</strong> - جامعة المستقبل، 2022</p>
              <p><strong>شهادة معتمدة في تطوير نماذج اللغة الكبيرة (LLM)</strong> - 2023</p>
              <p><strong>شهادة في تصميم تجارب الألعاب المعززة بالذكاء الاصطناعي</strong> - 2024</p>
            </CardContent>
          </Card>
        </aside>
      </div>

      <section className="mt-20">
        <h2 className="mb-8 text-center text-3xl font-bold">اختر شعارك المفضل</h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {logos.map((logo, index) => (
            <Card key={index} className="flex flex-col items-center justify-center p-6">
              <logo.component className="h-24 w-24 text-primary" />
              <CardTitle className="mt-4 text-xl">{logo.name}</CardTitle>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
