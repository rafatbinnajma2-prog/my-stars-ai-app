import { blogPosts } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import type { Metadata, ResolvingMetadata } from 'next';

type Props = {
  params: { slug: string }
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const slug = params.slug;
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return {
      title: 'المقالة غير موجودة'
    }
  }

  return {
    title: `${post.title} | واحتي الرقمية`,
    description: post.excerpt,
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find(p => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <article>
        <header className="mb-8">
          <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
            <Badge variant="secondary">{post.category}</Badge>
            <span>{post.date}</span>
          </div>
          <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            {post.title}
          </h1>
        </header>
        
        <Image
          src={post.image}
          alt={post.title}
          width={1200}
          height={600}
          className="mb-8 rounded-lg object-cover shadow-lg"
          data-ai-hint={post.dataAiHint}
        />

        <div 
          className="prose prose-lg max-w-none prose-p:text-muted-foreground prose-h2:font-headline prose-h2:text-foreground rtl"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </div>
  );
}

export async function generateStaticParams() {
  return blogPosts.map(post => ({
    slug: post.slug,
  }));
}
