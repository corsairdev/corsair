import { NextResponse } from 'next/server';
import { checkHandle } from '@/server/check-handle';

/** Is yourname.lug.dev free? */
export async function GET(request: Request) {
	const handle =
		new URL(request.url).searchParams.get('handle')?.trim().toLowerCase() ?? '';
	const result = await checkHandle(handle);
	if ('error' in result) {
		return NextResponse.json(
			{ error: result.error },
			{
				status: result.error === 'rate_limited' ? 429 : 502,
				headers: result.retryAfter
					? { 'Retry-After': result.retryAfter }
					: undefined,
			},
		);
	}
	return NextResponse.json(result, {
		headers: { 'Cache-Control': 'no-store' },
	});
}
