import { eq } from 'drizzle-orm';

import { db } from '@/db';
import { blogImage } from '@/db/blog-schema';

/** An image of a blog post. Its name holds a hash of its bytes, so it is cached for good. */
export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ name: string }> },
) {
	const { name } = await params;
	const [image] = process.env.DATABASE_URL
		? await db.select().from(blogImage).where(eq(blogImage.name, name))
		: [];
	if (!image) return new Response('Not found\n', { status: 404 });

	return new Response(new Uint8Array(image.data), {
		headers: {
			'Content-Type': image.contentType,
			// s-maxage is what Vercel's CDN reads: one database read per image.
			'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable',
			'X-Content-Type-Options': 'nosniff',
		},
	});
}
