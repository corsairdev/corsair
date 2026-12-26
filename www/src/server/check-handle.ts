import { HUB_URL } from '@/lib/claim-hub-url';
import type { LugHandleAnswer } from '@/lib/lug-handle';
import { LUG_HANDLE_API, readLugHandleAnswer } from '@/lib/lug-handle';
import { APP_URL, lugHandleProblem } from '@/lib/site-links';

type Failure = {
	error: 'unavailable' | 'rate_limited';
	retryAfter?: string | null;
};
export async function checkHandle(
	handle: string,
): Promise<LugHandleAnswer | Failure> {
	const problem = lugHandleProblem(handle);
	if (problem) return { available: false, reason: problem };
	// The public Lug service checks the production namespace only.
	const custom = HUB_URL.replace(/\/+$/, '') !== APP_URL;
	if (custom && !process.env.LUG_API_URL) return { error: 'unavailable' };
	try {
		const url = custom
			? new URL('/api/handle', process.env.LUG_API_URL)
			: new URL(LUG_HANDLE_API);
		url.searchParams.set('handle', handle);
		const upstream = await fetch(url.toString(), {
			cache: 'no-store',
			signal: AbortSignal.timeout(4000),
		});
		if (upstream.status === 429)
			return {
				error: 'rate_limited',
				retryAfter: upstream.headers.get('retry-after'),
			};
		if (upstream.ok) {
			const answer = readLugHandleAnswer(await upstream.json());
			if (answer) return answer;
		}
	} catch {
		// Hub verifies the name again after sign-in if the preflight fails.
	}
	return { error: 'unavailable' };
}
