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
  return (
    <div className="container mx-auto max-w-7xl px-4 py-16">
      <header className="mb-16 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl animate-fade-in-down">
          رواد المستقبل الرقمي بالذكاء الاصطناعي
        </h1>
        <p className="mt-4 text-lg text-muted-foreground animate-fade-in-down [animation-delay:200ms]">
          قصتنا في تسخير قوة الذكاء الاصطناعي لإطلاق حلول إبداعية تفوق التوقعات.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-16 md:grid-cols-3">
        <div className="md:col-span-2">
          <section className="mb-12">
            <h2 className="mb-4 text-3xl font-bold animate-fade-in">رؤيتنا</h2>
            <p className="leading-relaxed text-muted-foreground animate-fade-in [animation-delay:200ms]">
              "Stars AI" تأسست على إيمان عميق بأن الذكاء الاصطناعي هو المحرك الرئيسي للثورة الرقمية القادمة. نحن لا نبني مواقع أو ألعابًا فحسب، بل نصمم تجارب ذكية ومتكاملة تتعلم وتتطور. نستخدم أقوى محركات الذكاء الاصطناعي وأحدثها لتقديم حلول مبتكرة في تصميم الويب، تطوير الألعاب، وبناء متاجر إلكترونية تقدم تجربة تسوق فريدة وشخصية. هدفنا هو تحويل أفكار عملائنا إلى واقع رقمي متقدم يعيد تعريف معايير الصناعة.
            </p>
          </section>

          <section>
            <h2 className="mb-6 text-3xl font-bold animate-fade-in">خبراتنا التقنية</h2>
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
              <CardTitle>تخصصنا الأكاديمي</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p><strong>ماجستير في الذكاء الاصطناعي</strong> - جامعة المستقبل، 2022</p>
              <p><strong>شهادة معتمدة في تطوير النماذج اللغوية الكبيرة (LLM)</strong> - 2023</p>
              <p><strong>شهادة في تصميم تجارب الألعاب المعززة بالذكاء الاصطناعي</strong> - 2024</p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
