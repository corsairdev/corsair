import type { Metadata } from 'next';

import { ArticleCard } from '@/components/blog/article-card';
import { getAllPosts } from '@/lib/blog';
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

	return (
		<main className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
			<div className="mb-10">
				<p className="mb-2 font-[family-name:var(--font-code)] text-[11px] font-semibold uppercase tracking-wider text-foreground/40">
					Blog
				</p>
				<h1 className="mb-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
					Articles
				</h1>
				<p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
					Thoughts on building integrations for AI agents, shipping multi-tenant
					OAuth, and growing the Corsair open-source ecosystem.
				</p>
			</div>

			{posts.length === 0 ? (
				<div className="rounded-xl border border-dashed border-border bg-card/50 px-6 py-12 text-center">
					<p className="text-sm text-muted-foreground">No articles yet.</p>
				</div>
			) : (
				<div className="space-y-4">
					{posts.map((post) => (
						<ArticleCard key={post.slug} post={post} />
					))}
				</div>
			)}
		</main>
	);
}
