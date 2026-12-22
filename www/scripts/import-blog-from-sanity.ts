// One-time move of the blog out of Sanity. Fills the blog tables (drizzle/
// 0004_blog.sql) from a full export: documents.ndjson and images/<asset id>.png.
//
//   DATABASE_URL=... tsx scripts/import-blog-from-sanity.ts <export folder>
//
// One transaction: it all goes in, or nothing does. It refuses to run twice.

import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

import { createImageUrlBuilder } from '@sanity/image-url';
import { sql } from 'drizzle-orm';

import { db } from '../src/db';
import { blogImage, blogPost, blogPostVersion } from '../src/db/blog-schema';
import { faqsFromJsonLd } from '../src/lib/blog-seo';

type ImageField = { asset?: { _ref?: string }; alt?: string };
type SanityBlock = { _type: string; _key: string } & ImageField & {
		caption?: string;
	};
type SanityPost = {
	_id: string;
	_type: string;
	_updatedAt: string;
	title: string;
	slug: { current: string };
	description: string;
	author: string;
	publishedAt: string;
	body: SanityBlock[];
	metaTitle?: string;
	metaDescription?: string;
	targetKeywords?: string[];
	coverImage?: ImageField;
	socialShareImage?: ImageField;
	faqs?: { question?: string; answer?: string }[];
	jsonLd?: string;
};

const folder = process.argv[2];
if (!folder || !process.env.DATABASE_URL) {
	console.error('Usage: DATABASE_URL=... <script> <export folder>');
	process.exit(1);
}

const urls = createImageUrlBuilder({
	projectId: 'mlz37d9m',
	dataset: 'production',
});
const images = new Map<string, Buffer>();

function keep(bytes: Buffer): string {
	const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 40);
	images.set(`${hash}.png`, bytes);
	return `/blog-images/${hash}.png`;
}

const fetched = new Map<string, Promise<string>>();

/** The exact picture today's page shows at this size, fetched from Sanity. */
function rendition(url: string): Promise<string> {
	const known = fetched.get(url);
	if (known) return known;
	const saved = (async () => {
		const response = await fetch(url);
		const type = response.headers.get('content-type');
		if (!response.ok || type !== 'image/png') {
			throw new Error(`${url}: ${response.status} ${type}`);
		}
		return keep(Buffer.from(await response.arrayBuffer()));
	})();
	fetched.set(url, saved);
	return saved;
}

async function toRow(post: SanityPost, _index: number, posts: SanityPost[]) {
	// Sanity lists posts that share a publish time by id. A millisecond apart,
	// they stay in the order the site shows today.
	const after = posts.filter(
		(other) => other.publishedAt === post.publishedAt && other._id > post._id,
	).length;

	const share = [post.socialShareImage, post.coverImage].find(
		(image) => image?.asset?._ref,
	);
	const body = await Promise.all(
		post.body.map(async (block) => {
			if (block._type !== 'image') return block;
			return {
				_type: 'image',
				_key: block._key,
				src: await rendition(urls.image(block).width(1200).url()),
				alt: block.alt ?? '',
				...(block.caption && { caption: block.caption }),
			};
		}),
	);
	const faqs = (post.faqs ?? []).flatMap((faq) => {
		const question = faq.question?.trim();
		const answer = faq.answer?.trim();
		return question && answer ? [{ question, answer }] : [];
	});
	const cover = post.coverImage?.asset?._ref;

	return {
		slug: post.slug.current,
		title: post.title,
		description: post.description,
		author: post.author,
		body: body as (typeof blogPost.$inferInsert)['body'],
		status: 'published' as const,
		publishedAt: new Date(Date.parse(post.publishedAt) + after),
		updatedAt: new Date(post._updatedAt),
		metaTitle: post.metaTitle?.trim() || null,
		metaDescription: post.metaDescription?.trim() || null,
		keywords: (post.targetKeywords ?? []).filter(Boolean),
		faqs:
			faqs.length > 0
				? faqs
				: faqsFromJsonLd(post.jsonLd).map(({ question, answer }) => ({
						question,
						answer,
					})),
		coverImage: cover
			? keep(fs.readFileSync(path.join(folder, 'images', `${cover}.png`)))
			: null,
		coverAlt: post.coverImage?.alt?.trim() || null,
		shareImage: share
			? await rendition(
					urls.image(share).width(1200).height(630).fit('crop').url(),
				)
			: null,
	};
}

async function main() {
	const documents = fs
		.readFileSync(path.join(folder, 'documents.ndjson'), 'utf8')
		.trim()
		.split('\n')
		.map((line) => JSON.parse(line) as SanityPost);
	// An id with a dot is a draft that was never published.
	const posts = documents.filter(
		(document) => document._type === 'post' && !document._id.includes('.'),
	);

	// Every uploaded original, whether or not a post still shows it.
	for (const file of fs.readdirSync(path.join(folder, 'images'))) {
		keep(fs.readFileSync(path.join(folder, 'images', file)));
	}
	const rows = await Promise.all(posts.map(toRow));

	await db.transaction(async (tx) => {
		const [{ count }] = await tx
			.select({ count: sql<number>`count(*)::int` })
			.from(blogPost);
		if (count > 0) throw new Error(`blog_post already has ${count} posts`);

		for (const [name, data] of images) {
			await tx
				.insert(blogImage)
				.values({ name, data, contentType: 'image/png' });
		}
		await tx.insert(blogPost).values(rows);
		// The untouched Sanity records, as each post's first saved version.
		await tx
			.insert(blogPostVersion)
			.values(posts.map((post) => ({ slug: post.slug.current, post })));
	});

	const bytes = [...images.values()].reduce((sum, b) => sum + b.length, 0);
	console.log(`${rows.length} posts, ${images.size} images, ${bytes} bytes`);
}

main()
	.catch((error) => {
		console.error(error);
		process.exitCode = 1;
	})
	// Not pool.end(): called through the wrapper in src/db it never finishes.
	.finally(() => process.exit());
