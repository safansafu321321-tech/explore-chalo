import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost } from "@/config/blog";
import { Container, Section } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Clock, ArrowLeft } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Blog" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <article>
        <section className="relative pt-40 pb-12 bg-navy-950">
          <Container>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-cream-50/60 hover:text-gold-400 transition-colors mb-8"
            >
              <ArrowLeft size={16} />
              Back to blog
            </Link>
            <Badge variant="outline" className="mb-4">
              {post.category}
            </Badge>
            <h1 className="font-display text-4xl md:text-6xl text-cream-50 max-w-4xl leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-6 mt-6 text-sm text-cream-50/50">
              <span>{post.author}</span>
              <span>
                {new Date(post.date).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {post.readTime}
              </span>
            </div>
          </Container>
        </section>

        <div className="relative h-[40vh] min-h-[300px]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>

        <Section>
          <Container>
            <div className="max-w-3xl mx-auto prose prose-lg">
              <p className="text-xl text-muted leading-relaxed mb-8">
                {post.excerpt}
              </p>
              <div className="space-y-6 text-navy-900 leading-relaxed">
                <p>
                  At Explore Chalo, we believe every journey begins with the right
                  information. Our team of travel architects and destination
                  specialists has spent years curating experiences that go beyond
                  the ordinary — and we&apos;re passionate about sharing that
                  knowledge with you.
                </p>
                <p>
                  Whether you&apos;re planning your first international trip or
                  orchestrating a once-in-a-lifetime celebration, the details
                  matter. From choosing the right season to visit, to understanding
                  local customs and securing the best rates — we&apos;ve got you
                  covered.
                </p>
                <p>
                  Ready to turn inspiration into reality? Our team is here to
                  craft a bespoke itinerary tailored to your preferences, budget,
                  and timeline. No generic packages — just experiences designed
                  around you.
                </p>
              </div>
            </div>
          </Container>
        </Section>
      </article>

      <Section className="bg-cream-100">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl text-navy-900">
              Inspired? Let&apos;s plan your journey
            </h2>
          </div>
          <div className="text-center">
            <Link href="/contact">
              <MagneticButton size="lg">Get in Touch</MagneticButton>
            </Link>
          </div>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section>
          <Container>
            <h2 className="font-display text-2xl text-navy-900 mb-8">
              More stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="group">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-3">
                    <Image
                      src={r.image}
                      alt={r.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="33vw"
                    />
                  </div>
                  <h3 className="font-display text-lg text-navy-900 group-hover:text-gold-600 transition-colors">
                    {r.title}
                  </h3>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
