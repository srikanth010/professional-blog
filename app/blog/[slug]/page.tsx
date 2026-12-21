import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post: any) => ({
    slug: post.slug,
  }));
}

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;

  const post = getPostBySlug(slug);

  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 pb-20 pt-24">
      <a
        href="/"
        className="mb-8 inline-block text-sm text-muted transition-colors hover:text-foreground"
      >
        ← Back to portfolio
      </a>
      <h1 className="mb-4 font-serif text-4xl">
        {post.metadata.title}
      </h1>
      <div className="prose mt-8">
        {post.content}
      </div>
    </article>
  );
}
