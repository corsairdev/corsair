import type { OtiLabsContext } from '../index';

type Answer = {
	status?: number;
	/** unknown: tests also send bodies of the wrong shape. */
	body: unknown;
	headers?: Record<string, string>;
};
type Sent = { url: string; method: string; headers: Headers };

/** Stands in for the network, so the tests still run core's own request code. */
export function fakeFetch() {
	const original = global.fetch;
	const sent: Sent[] = [];
	const answers: Answer[] = [];
	global.fetch = async (input, init) => {
		sent.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers: new Headers(init?.headers),
		});
		const { status = 200, body, headers } = answers.shift() ?? { body: {} };
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json', ...headers },
		});
	};
	return {
		sent,
		answer: (...next: Answer[]) => answers.push(...next),
		restore: () => {
			global.fetch = original;
		},
	};
}

/**
 * Only `key` and what event logging reads: the endpoints use nothing else.
 * unknown: a full context needs a database, which these tests do without.
 */
export const context = (key = 'oti_test') =>
	({
		key,
		database: undefined,
		$getAccountId: async () => 'account_test',
	}) as unknown as OtiLabsContext;
