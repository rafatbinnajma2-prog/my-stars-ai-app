"use client";

import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { projects } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';

const categories = ['الكل', ...Array.from(new Set(projects.map(p => p.category)))];

export default function PortfolioPage() {
  const [filter, setFilter] = useState('الكل');

  const filteredProjects = filter === 'الكل'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <div className="container mx-auto max-w-7xl px-4 py-16">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl animate-fade-in-down">
          أعمالي
        </h1>
        <p className="mt-4 text-lg text-muted-foreground animate-fade-in-down [animation-delay:200ms]">
          استعراض لمجموعة من المشاريع التي قمت بتصميمها وتطويرها.
        </p>
      </header>

      <div className="mb-8 flex flex-wrap justify-center gap-2 animate-fade-in">
        {categories.map(category => (
          <Button
            key={category}
            variant={filter === category ? 'default' : 'secondary'}
            onClick={() => setFilter(category)}
            className="rounded-full"
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <Card key={project.id} className="group overflow-hidden animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
            <CardHeader className="p-0">
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={project.dataAiHint}
                />
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <Badge variant="secondary" className="mb-2">{project.category}</Badge>
              <CardTitle className="mb-2 text-xl">{project.title}</CardTitle>
              <p className="text-muted-foreground line-clamp-2">{project.description}</p>
            </CardContent>
            <CardFooter className="p-6 pt-0">
              <Button asChild variant="link" className="px-0">
                <Link href={`/portfolio/${project.id}`}>
                  شاهد التفاصيل <ArrowLeft className="mr-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
