import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { blogPosts } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'المدونة | واحتي الرقمية',
  description: 'مقالات وأفكار حول أحدث اتجاهات التكنولوجيا، التصميم، والبرمجة.',
};

export default function BlogPage() {
  const categories = Array.from(new Set(blogPosts.map(p => p.category)));

  return (
    <div className="container mx-auto max-w-7xl px-4 py-16">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl animate-fade-in-down">
          المدونة
        </h1>
        <p className="mt-4 text-lg text-muted-foreground animate-fade-in-down [animation-delay:200ms]">
          مقالات وأفكار حول أحدث اتجاهات التكنولوجيا، التصميم، والبرمجة.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
        <main className="lg:col-span-3">
          <div className="space-y-12">
            {blogPosts.map((post, index) => (
              <Card key={post.slug} className="group flex flex-col overflow-hidden md:flex-row animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
                <div className="relative h-64 w-full md:w-1/3">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={post.dataAiHint}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <CardHeader className="p-0">
                    <div className="mb-2 flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{post.date}</span>
                      <Badge variant="secondary">{post.category}</Badge>
                    </div>
                    <CardTitle className="mb-2 text-2xl">
                      <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">{post.title}</Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow p-0">
                    <p className="text-muted-foreground line-clamp-3">{post.excerpt}</p>
                  </CardContent>
                  <CardFooter className="p-0 pt-4">
                    <Button asChild variant="link" className="px-0">
                      <Link href={`/blog/${post.slug}`}>
                        اقرأ المزيد <ArrowLeft className="mr-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </div>
              </Card>
            ))}
          </div>
        </main>
        
        <aside className="space-y-8 animate-fade-in-up">
          <Card>
            <CardHeader><CardTitle>النشرة البريدية</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">اشترك لتصلك آخر المقالات.</p>
              <Input type="email" placeholder="بريدك الإلكتروني" />
              <Button className="w-full">اشتراك</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>الفئات</CardTitle></CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {categories.map(cat => (
                  <li key={cat}><Link href="#" className="text-muted-foreground hover:text-primary">{cat}</Link></li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>آخر المقالات</CardTitle></CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {blogPosts.slice(0, 3).map(post => (
                  <li key={post.slug}><Link href={`/blog/${post.slug}`} className="text-muted-foreground hover:text-primary">{post.title}</Link></li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
