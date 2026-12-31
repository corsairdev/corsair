import { createCorsair } from 'corsair/core';
import type { Raw } from './client';
import { oddsrelay } from './index';

export const KEY = 'or_live_fixture';
export const { api } = createCorsair({
	plugins: [oddsrelay({ key: KEY, permissions: { mode: 'open' } })],
}).oddsrelay;

/** What an operation answers. It differs per operation, and the tests compare all of it. */
export type Reply = Promise<Raw>;

type Answer = Response | Error;
let answers: Answer[] = [];
/** Every request that went out, in order. */
export let sent: Request[] = [];

/** What OddsRelay answers, one after the other. A call beyond these fails the test. */
export function answer(...next: Answer[]) {
	answers.push(...next);
}

beforeEach(() => {
	answers = [];
	sent = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		// The real thing refuses what a mock would let through, such as a body on a GET.
		sent.push(new Request(url as string | URL, init));
		const next = answers.shift();
		if (!next) throw new Error(`Nothing expected for ${url}`);
		if (next instanceof Error) throw next;
		return next;
	});
});
afterEach(() => {
	// A test that expected more requests than it got has not tested them.
	expect(answers).toHaveLength(0);
	jest.restoreAllMocks();
});

export const quote = (cost: number): Response =>
	Response.json({ cost, remaining: 40_000, rate_card: '2026-09' });
export const paid = (body: object, cost = 6, remaining = '39994'): Response =>
	Response.json(body, {
		headers: {
			'X-Tokens-Cost': String(cost),
			'X-Tokens-Remaining': remaining,
		},
	});
export const failure = (
	status: number,
	code: string,
	message: string,
	more: object = {},
	headers: Record<string, string> = {},
): Response =>
	Response.json(
		{ error: { code, message, request_id: 'or_req_1', ...more } },
		{ status, headers },
	);
export const none = async () => {
	throw new Error('this should have been refused');
};
export const caught = (promise: Reply) =>
	promise.then(none).catch((error: Error) => error);
