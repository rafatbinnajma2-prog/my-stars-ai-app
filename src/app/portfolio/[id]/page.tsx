import { projects } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ExternalLink, Tag } from 'lucide-react';
import type { Metadata, ResolvingMetadata } from 'next';

type Props = {
  params: { id: string }
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const id = params.id
  const project = projects.find(p => p.id === id);

  if (!project) {
    return {
      title: 'المشروع غير موجود'
    }
  }

  return {
    title: `${project.title} | واحتي الرقمية`,
    description: project.description,
  }
}

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = projects.find(p => p.id === params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-16">
      <header className="mb-8">
        <Badge variant="secondary" className="mb-2">{project.category}</Badge>
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
      </header>
      
      <div className="mb-12">
        <Image
          src={project.gallery[0]}
          alt={`صورة رئيسية لمشروع ${project.title}`}
          width={1200}
          height={675}
          className="rounded-lg object-cover shadow-lg"
          data-ai-hint={project.dataAiHint}
        />
      </div>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="mb-4 text-3xl font-bold">عن المشروع</h2>
          <p className="leading-relaxed text-muted-foreground">{project.description}</p>
        </div>
        <aside className="space-y-6">
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-xl font-semibold">
              <Tag className="h-5 w-5 text-primary" />
              التقنيات المستخدمة
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map(t => (
                <Badge key={t} variant="outline">{t}</Badge>
              ))}
            </div>
          </div>
          {project.liveUrl !== '#' && (
            <div>
              <Button asChild className="w-full">
                <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  زيارة المشروع
                  <ExternalLink className="mr-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          )}
        </aside>
      </div>

      {project.gallery.length > 1 && (
        <section className="mt-16">
          <h2 className="mb-6 text-3xl font-bold text-center">معرض الصور</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.gallery.slice(1).map((img, index) => (
              <Image
                key={index}
                src={img}
                alt={`صورة ${index + 2} من مشروع ${project.title}`}
                width={800}
                height={600}
                className="rounded-lg object-cover shadow-md"
                data-ai-hint={project.dataAiHint}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export async function generateStaticParams() {
  return projects.map(project => ({
    id: project.id,
  }));
}
