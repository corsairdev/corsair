import { db } from '@/db';
import { blogImage } from '@/db/blog-schema';
import { imageName, mayPublish } from '@/lib/blog-publish';

/** Stores one image for a post and returns its path. The same image under the same file name is kept once. */
export async function POST(request: Request) {
	if (!mayPublish(request)) {
		return Response.json({ message: 'Not allowed' }, { status: 401 });
	}

	const contentType = request.headers.get('content-type') ?? '';
	const data = Buffer.from(await request.arrayBuffer());
	const fileName = new URL(request.url).searchParams.get('name') ?? undefined;
	const name = imageName(data, contentType, fileName);
	if (!name || data.length === 0) {
		return Response.json(
			{ message: 'Send a PNG, JPEG, WebP or GIF image' },
			{ status: 415 },
		);
	}

	await db
		.insert(blogImage)
		.values({ name, contentType, data })
		.onConflictDoNothing();
	return Response.json({ src: `/blog-images/${name}` });
}
