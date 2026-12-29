import type { LugHandleAnswer } from '@/lib/lug-handle';
import { LUG_HANDLE_API, readLugHandleAnswer } from '@/lib/lug-handle';
import { lugHandleProblem } from '@/lib/site-links';

type Failure = {
	error: 'unavailable' | 'rate_limited';
	retryAfter?: string | null;
};
export async function checkHandle(
	handle: string,
): Promise<LugHandleAnswer | Failure> {
	const problem = lugHandleProblem(handle);
	if (problem) return { available: false, reason: problem };
	try {
		const upstream = await fetch(
			`${LUG_HANDLE_API}?${new URLSearchParams({ handle })}`,
			{ cache: 'no-store', signal: AbortSignal.timeout(4000) },
		);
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
