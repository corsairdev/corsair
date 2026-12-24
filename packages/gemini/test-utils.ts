import { createCorsair } from 'corsair/core';
import { gemini } from './index';

export type Sent = {
	method: string;
	path: string;
	headers: Headers;
	// unknown: request bodies are parsed JSON, read with matchers.
	body: unknown;
};

/**
 * The plugin as a caller has it, through createCorsair, with Google's side
 * answered by `reply`. Nothing between the call and fetch is mocked, so what
 * `sent` holds is what Google would get.
 */
export function geminiWith(
	// unknown: each test answers with its own JSON.
	reply: (sent: Sent, count: number) => Response | unknown,
) {
	const sent: Sent[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = new URL(String(input));
		expect(url.origin).toBe('https://generativelanguage.googleapis.com');
		const raw = init?.body;
		const call: Sent = {
			method: init?.method ?? 'GET',
			path: url.pathname + url.search,
			headers: new Headers(init?.headers),
			body: typeof raw === 'string' ? JSON.parse(raw) : raw,
		};
		sent.push(call);
		const answer = reply(call, sent.length);
		return answer instanceof Response ? answer : Response.json(answer);
	});
	// No database: an operation's event is not stored, and core says so.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	const corsair = createCorsair({ plugins: [gemini({ key: 'test-key' })] });
	return { api: corsair.gemini.api, sent };
}
