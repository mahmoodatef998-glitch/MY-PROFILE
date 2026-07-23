import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { format } from "date-fns";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";
import { parseJsonArray } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Insights",
  description: `Articles and insights from ${SITE.name} on digital transformation, CRM, ERP, AI automation, and marketing systems.`,
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <>
      <section className="section-pad pt-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="Insights"
            title="Articles & perspectives"
            description="Practical thinking on CRM, ERP, AI automation, and digital transformation for business leaders."
          />

          <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const tags = parseJsonArray(post.tags);
              return (
                <StaggerItem key={post.id}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block h-full overflow-hidden rounded-[1.75rem] border border-foreground/8 bg-card/70 transition duration-500 hover:-translate-y-1 hover:border-primary/40"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={post.coverImage || "/images/blog/transformation.svg"}
                        alt={post.title}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs text-muted">
                        <span className="text-accent">{post.category}</span>
                        <span>·</span>
                        <time dateTime={new Date(post.publishedAt).toISOString()}>
                          {format(new Date(post.publishedAt), "MMM d, yyyy")}
                        </time>
                      </div>
                      <h2 className="mt-3 text-lg font-semibold text-foreground group-hover:text-primary/90">
                        {post.title}
                      </h2>
                      {post.excerpt ? (
                        <p className="mt-2 line-clamp-2 text-sm text-muted">
                          {post.excerpt}
                        </p>
                      ) : null}
                      {tags.length > 0 ? (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-foreground/8 bg-foreground/5 px-2 py-0.5 text-[11px] text-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
                      <p className="mt-4 flex items-center gap-2 text-sm font-medium text-muted transition group-hover:text-foreground">
                        Read article
                        <ArrowUpRight className="h-4 w-4" />
                      </p>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>

          {posts.length === 0 ? (
            <p className="mt-12 text-center text-muted">
              Articles will be published soon.
            </p>
          ) : null}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
