import { readMark } from '@/components/site/lab/home/integrations/mark';
export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ id: string }> },
) {
	const data = readMark((await params).id);
	return data
		? new Response(new Uint8Array(data), {
				headers: {
					'Content-Type': 'image/png',
					'Cache-Control': 'public, max-age=86400',
				},
			})
		: new Response(null, { status: 404 });
}
