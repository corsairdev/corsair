import { mayPublish, previewPath } from '@/lib/blog-publish';

/** A link that shows a post as it is saved, to someone without the token. */
export function GET(request: Request) {
	if (!mayPublish(request)) {
		return Response.json({ message: 'Not allowed' }, { status: 401 });
	}
	const slug = new URL(request.url).searchParams.get('slug') ?? '';
	return Response.json({ path: previewPath(slug) });
}
