import type { Metadata } from 'next';

import Link from 'next/link';

import { ReadingFrame } from '@/components/site/reading/reading-frame';
import { formatPostDate, getAllPosts } from '@/lib/blog';
import { socialMetadata } from '@/lib/social-metadata';

const TITLE = 'Blog: AI agent integrations, MCP and OAuth';
const DESCRIPTION =
	'Guides and tested comparisons on connecting AI agents to apps: MCP servers, multi-tenant OAuth, permissions and approvals, and the Corsair open-source SDK.';

export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: {
		canonical: '/blog',
	},
	...socialMetadata({ title: TITLE, description: DESCRIPTION, path: '/blog' }),
};

export default async function BlogPage() {
	const posts = await getAllPosts();

	// A list, not a wall of cards: date, title and one line, split by joints,
	// so a hundred posts scan in one pass.
	return (
		<main>
			<ReadingFrame
				toc={[]}
				head={
					<>
						<h1 className="reading-title">Articles</h1>
						<p className="reading-lede">
							Thoughts on building integrations for AI agents, shipping
							multi-tenant OAuth, and growing the Corsair open-source ecosystem.
						</p>
						<p className="reading-facts">
							<span>{posts.length} articles</span>
						</p>
					</>
				}
			>
				{posts.length === 0 ? (
					<p className="reading-note">No articles yet.</p>
				) : (
					<ol className="reading-rows">
						{posts.map((post) => (
							<li key={post.slug}>
								<Link
									href={`/blog/${post.slug}`}
									className="group grid gap-x-8 gap-y-1 py-5 no-underline sm:grid-cols-[8.5rem_minmax(0,1fr)]"
								>
									<time
										dateTime={post.publishedAt}
										className="pt-1 font-[family-name:var(--font-code)] text-[13px] text-[var(--read-muted)]"
									>
										{formatPostDate(post.publishedAt)}
									</time>
									<span className="min-w-0">
										<h2 className="font-[family-name:var(--font-body)] text-[18px] font-semibold normal-case leading-snug tracking-[-0.01em] text-[var(--read-ink)] group-hover:underline">
											{post.title}
										</h2>
										<span className="mt-1.5 line-clamp-2 max-w-[62ch] text-[15px] leading-relaxed text-[var(--read-muted)]">
											{post.description}
										</span>
									</span>
								</Link>
							</li>
						))}
					</ol>
				)}
			</ReadingFrame>
		</main>
	);
}
