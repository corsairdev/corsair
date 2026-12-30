import { startUrl } from '@/lib/start-url';

/**
 * corsair.dev/start: the short address for signing up, used in blog posts and
 * on links from the old lug.dev. It goes straight to Hub, where people connect
 * their apps. Not a permanent redirect: browsers would keep that for good.
 */
export function GET(request: Request): Response {
	return new Response(null, {
		status: 307,
		headers: { Location: startUrl(new URL(request.url).search) },
	});
}
