import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/config/blog";
import { Container, Section } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ArrowUpRight, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Travel tips, destination guides, wedding inspiration, and visa advice from the Explore Chalo team.",
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <section className="relative pt-40 pb-16 bg-navy-950">
        <Container>
          <Badge variant="outline" className="mb-4">
            Blog
          </Badge>
          <h1 className="font-display text-5xl md:text-7xl text-cream-50">
            Stories & insights
          </h1>
          <p className="mt-4 text-cream-50/60 text-lg max-w-xl">
            Travel inspiration, planning guides, and expert advice from our team.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 rounded-2xl overflow-hidden bg-cream-100 card-lift"
          >
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[360px]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <span className="text-xs uppercase tracking-[0.15em] text-gold-600 mb-3">
                {featured.category}
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-navy-900 mb-4 group-hover:text-gold-600 transition-colors">
                {featured.title}
              </h2>
              <p className="text-muted leading-relaxed mb-6">{featured.excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-muted">
                <span>{featured.author}</span>
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {featured.readTime}
                </span>
              </div>
            </div>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group"
              >
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-4">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <span className="text-[10px] uppercase tracking-[0.15em] text-gold-600">
                  {post.category}
                </span>
                <h3 className="font-display text-xl text-navy-900 mt-1 mb-2 group-hover:text-gold-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-muted line-clamp-2">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1 mt-3 text-xs uppercase tracking-[0.15em] text-navy-900 group-hover:text-gold-600 transition-colors">
                  Read more
                  <ArrowUpRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
