"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Image from 'next/image';
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, { message: "يجب أن يكون الاسم من حرفين على الأقل." }),
  email: z.string().email({ message: "الرجاء إدخال عنوان بريد إلكتروني صالح." }),
  message: z.string().min(10, { message: "يجب أن تكون الرسالة من 10 أحرف على الأقل." }),
});

export default function ContactPage() {
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            message: "",
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        
        toast({
          title: "تم إرسال رسالتك بنجاح!",
          description: "شكراً لاهتمامك. سيتواصل معك أحد خبرائنا قريباً.",
        });

        form.reset();
    }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-16">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl animate-fade-in-down">
          لنبدأ مشروعك القادم
        </h1>
        <p className="mt-4 text-lg text-muted-foreground animate-fade-in-down [animation-delay:200ms]">
          هل لديك فكرة مبتكرة؟ نحن هنا لتحويلها إلى واقع باستخدام قوة الذكاء الاصطناعي.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <Card className="animate-fade-in-up">
          <CardHeader>
            <CardTitle>أرسل استفسارك</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>الاسم الكامل</FormLabel>
                      <FormControl>
                        <Input placeholder="اسمك الكامل" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>البريد الإلكتروني</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="example@email.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>صف مشروعك</FormLabel>
                      <FormControl>
                        <Textarea placeholder="أخبرنا عن فكرتك، متطلباتك، وأهدافك..." rows={6} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={form.formState.isSubmitting}>
                   {form.formState.isSubmitting ? 'جارٍ الإرسال...' : 'إرسال الطلب'}
                   {!form.formState.isSubmitting && <Send className="mr-2 h-4 w-4" />}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="space-y-8 animate-fade-in-up [animation-delay:200ms]">
          <Card>
            <CardHeader>
              <CardTitle>معلومات الاتصال</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">projects@starsai.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground ltr">(+123) 456-7890</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">واحة التكنولوجيا، دبي، الإمارات</span>
              </div>
            </CardContent>
          </Card>
          <div className="overflow-hidden rounded-lg shadow-md">
            <Image
                src="https://placehold.co/600x400.png"
                width={600}
                height={400}
                alt="خريطة موقع الشركة"
                className="w-full object-cover"
                data-ai-hint="map location office"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
