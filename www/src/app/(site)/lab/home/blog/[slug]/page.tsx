import { notFound } from 'next/navigation';
import { BlogProse } from '@/components/blog/blog-prose';
import { StoryArt } from '@/components/site/lab/home/drawings/illustration';
import { Edition, meta } from '@/components/site/lab/home/edition';
import { article, journal } from '@/components/site/lab/home/journal';
import { home } from '@/components/site/lab/home/products';
import { formatPostDate } from '@/lib/blog';
import { blogMarkdownPath } from '@/lib/blog-markdown';

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
	const post = await article((await params).slug);
	if (!post) notFound();
	const path = '/blog/' + post.slug;
	return {
		...meta(path, post.title, post.description),
		alternates: {
			canonical: path,
			types: { 'text/markdown': blogMarkdownPath(post.slug) },
		},
	};
}
export default async function Page({ params }: Props) {
	const post = await article((await params).slug);
	if (!post) notFound();
	const posts = (await journal())
		.filter((p) => p.slug !== post.slug)
		.slice(0, 3);
	return (
		<Edition
			title={post.title}
			lead={post.description}
			kind="BlogPosting"
			art={<StoryArt slug={post.slug} small={false} />}
			extra={{
				headline: post.title,
				datePublished: post.publishedAt,
				author: { '@type': 'Person', name: post.author },
			}}
			trail={[
				['Blog', '/blog'],
				[post.title, '/blog/' + post.slug],
			]}
		>
			<article className="ae-article as-width as-rule">
				<span className="ae-note">
					{post.author} · {formatPostDate(post.publishedAt)}
					{'excerpt' in post ? ' · Excerpt' : ''}
				</span>
				{'body' in post ? (
					<BlogProse value={post.body} />
				) : (
					<>
						{post.excerpt.map((p) => (
							<p key={p}>{p}</p>
						))}
						<a
							className="as-link"
							href={'https://corsair.dev/blog/' + post.slug}
						>
							Read the full article
						</a>
					</>
				)}
				<h2>Keep reading.</h2>
				<div className="ae-rows">
					{posts.map((p) => (
						<a key={p.slug} href={home + '/blog/' + p.slug}>
							{p.title}
						</a>
					))}
				</div>
			</article>
		</Edition>
	);
}
