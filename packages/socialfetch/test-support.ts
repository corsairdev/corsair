import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// `unknown` in this file: arguments and answers are documented JSON of 1,203 different shapes.
export type Example = {
	id: string;
	args: Record<string, unknown>;
	/** Social Fetch's own curl for the operation, from its docs. */
	request: { method: string; url: string; body?: unknown } | null;
	/** Its documented answers, cut to one item per list. */
	responses: unknown[];
};

export const examples: Example[] = readFileSync(
	join(__dirname, 'test-fixtures/examples.jsonl'),
	'utf8',
)
	.trim()
	.split('\n')
	.map((line) => JSON.parse(line) as Example);

export type Call = { url: string; init: RequestInit };

/** Answers fetch from a queue and keeps what was sent. */
export function mockFetch() {
	const calls: Call[] = [];
	const replies: Response[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		calls.push({ url: String(input), init: init ?? {} });
		const next = replies.shift();
		if (!next) throw new Error('No reply queued');
		return next;
	});
	return {
		calls,
		reply(status: number, body: unknown, headers: Record<string, string> = {}) {
			replies.push(
				new Response(JSON.stringify(body), {
					status,
					headers: { 'content-type': 'application/json', ...headers },
				}),
			);
		},
	};
}
