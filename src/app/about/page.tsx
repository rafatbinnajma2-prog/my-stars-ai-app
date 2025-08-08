import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { skills } from "@/lib/data";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'من أنا | واحتي الرقمية',
  description: 'تعرف على قصتي المهنية، مهاراتي، والخبرات التي أمتلكها في مجال تطوير وتصميم المواقع.',
};

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-16">
      <header className="mb-16 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          رحلتي في عالم التكنولوجيا
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          قصة شغفي بالبرمجة والتصميم، وكيف أساهم في بناء مستقبل رقمي أفضل.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-16 md:grid-cols-3">
        <div className="md:col-span-2">
          <section className="mb-12">
            <h2 className="mb-4 text-3xl font-bold">قصتي</h2>
            <p className="leading-relaxed text-muted-foreground">
              منذ صغري وأنا مفتون بعالم الحواسيب وكيفية عملها. بدأ شغفي بالبرمجة في سن مبكرة، حيث كنت أقضي ساعات في تعلم لغات البرمجة وتصميم المواقع البسيطة. مع مرور الوقت، تحول هذا الشغف إلى مسيرة مهنية، قادتني إلى العمل على مشاريع متنوعة وملهمة ساهمت في صقل مهاراتي وتوسيع رؤيتي. أؤمن بأن التكنولوجيا هي أداة قوية يمكنها حل المشكلات وتحسين حياة الناس، وهذا هو الدافع الرئيسي وراء كل سطر برمجي أكتبه وكل تصميم أبتكره.
            </p>
          </section>

          <section>
            <h2 className="mb-6 text-3xl font-bold">المهارات والخبرات</h2>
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
            alt="صورة شخصية في بيئة عمل"
            width={400}
            height={500}
            className="mb-8 rounded-lg object-cover shadow-lg"
            data-ai-hint="person working"
          />
          <Card>
            <CardHeader>
              <CardTitle>التعليم والشهادات</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p><strong>بكالوريوس في علوم الحاسب</strong> - جامعة التكنولوجيا، 2020</p>
              <p><strong>شهادة مطور ويب متقدم</strong> - منصة التطوير، 2021</p>
              <p><strong>شهادة تصميم تجربة المستخدم</strong> - أكاديمية التصميم، 2022</p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
