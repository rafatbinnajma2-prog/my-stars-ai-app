import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { skills } from "@/lib/data";
import type { Metadata } from 'next';
import { Icons } from "@/components/icons";

export const metadata: Metadata = {
  title: 'عنا | Stars AI',
  description: 'تعرف على رؤيتنا وخبراتنا وكيف نستخدم الذكاء الاصطناعي لبناء الجيل القادم من المواقع والألعاب والمتاجر الإلكترونية.',
};

export default function AboutPage() {

  const logos = [
    { component: Icons.logo, name: 'المكعب' },
    { component: Icons.logo2, name: 'العقل الإلكتروني' },
    { component: Icons.logo3, name: 'البصمة الذكية' },
    { component: Icons.logo4, name: 'النواة الرقمية' },
    { component: Icons.logo5, name: 'النجم الرقمي' },
    { component: Icons.logo6, name: 'سديم الذكاء' },
    { component: Icons.logo7, name: 'دارة النجوم' },
    { component: Icons.logo8, name: 'نجمة البكسل' },
    { component: Icons.logo9, name: 'المكعب الرقمي' },
    { component: Icons.logo10, name: 'مكعب البيانات' },
    { component: Icons.logo11, name: 'المكعب النجمي' },
    { component: Icons.logo12, name: 'مكعب الطاقة' },
    { component: Icons.logo13, name: 'الدب الأكبر' },
  ];

  return (
    <div className="container mx-auto max-w-7xl px-4 py-16">
      <header className="mb-16 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          رواد بناء المستقبل الرقمي بالذكاء الاصطناعي
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          قصتنا في تسخير قوة الذكاء الاصطناعي لإطلاق حلول إبداعية تفوق التوقعات.
        </p>
      </header>

      <section className="mb-12">
        <h2 className="mb-8 text-center text-3xl font-bold">خيارات الشعارات المتاحة</h2>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {logos.map((logo, index) => (
            <Card key={index} className="flex flex-col items-center justify-center p-6">
              <logo.component className="h-24 w-24 text-primary" />
              <p className="mt-4 font-semibold">{logo.name}</p>
            </Card>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-16 md:grid-cols-3">
        <div className="md:col-span-2">
          <section className="mb-12">
            <h2 className="mb-4 text-3xl font-bold">رؤيتنا</h2>
            <p className="leading-relaxed text-muted-foreground">
              تأسست "Stars AI" على إيمان عميق بأن الذكاء الاصطناعي هو المحرك الرئيسي للثورة الرقمية القادمة. نحن لا نبني مجرد مواقع ويب أو ألعاب؛ بل نصمم تجارب ذكية ومتكاملة تتعلم وتتطور. نستخدم أقوى وأحدث المحركات التي تدعم الذكاء الاصطناعي لتقديم حلول مبتكرة في تصميم الويب، تطوير الألعاب، وبناء متاجر إلكترونية تقدم تجربة تسوق فريدة ومخصصة. هدفنا هو تحويل أفكار عملائنا إلى واقع رقمي متقدم يعيد تعريف معايير الصناعة.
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
          <Card>
            <CardHeader>
              <CardTitle>تخصصنا الأكاديمي</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p><strong>ماجستير في الذكاء الاصطناعي</strong> - جامعة المستقبل، 2022</p>
              <p><strong>شهادة معتمدة في تطوير النماذج اللغوية الكبيرة (LLM)</strong> - 2023</p>
              <p><strong>شهادة في تصميم تجربة الألعاب المعززة بالذكاء الاصطناعي</strong> - 2024</p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
