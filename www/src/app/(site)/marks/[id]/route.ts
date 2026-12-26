import {
	readMark,
	readNightMark,
	webMark,
} from '@/components/site/integrations/mark';

// `/marks/<app>`, and `?theme=dark` for a dark ground.
export async function GET(
	request: Request,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const night = new URL(request.url).searchParams.get('theme') === 'dark';
	const png = night ? await readNightMark(id) : readMark(id);
	if (!png) return new Response(null, { status: 404 });
	const { data, type } = await webMark(png);
	return new Response(new Uint8Array(data), {
		headers: {
			'Content-Type': type,
			// The CDN keeps it until the next deploy.
			'Cache-Control': 'public, max-age=86400, s-maxage=31536000',
		},
	});
}
