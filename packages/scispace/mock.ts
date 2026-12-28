import { createCorsair } from 'corsair/core';
import type { Raw } from './client';
import { scispace } from './index';

export const KEY = 'fixture-key';
export const { api } = createCorsair({
	plugins: [scispace({ key: KEY, permissions: { mode: 'open' } })],
}).scispace;

/** What an operation answers. It differs per operation, and the tests compare all of it. */
export type Reply = Promise<Raw>;

type Answer =
	| Response
	| Error
	| ((request: Request) => Response | Promise<Response>);
let answers: Answer[] = [];
/** Every request that went out, in order. */
export let sent: Request[] = [];

/** What SciSpace answers, one after the other. A call beyond these fails the test. */
export function answer(...next: Answer[]) {
	answers.push(...next);
}

beforeEach(() => {
	answers = [];
	sent = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		// The real thing refuses what a mock would let through, such as a body on a GET.
		const request = new Request(url as string | URL, init);
		sent.push(request);
		const next = answers.shift();
		if (!next) throw new Error(`Nothing expected for ${request.url}`);
		if (next instanceof Error) throw next;
		return typeof next === 'function' ? next(request) : next;
	});
});
afterEach(() => {
	// A test that expected more requests than it got has not tested them.
	expect(answers).toHaveLength(0);
	jest.restoreAllMocks();
});

/** SciSpace's error body. The message must never be repeated, because it can hold a path or a name. */
export const failure = (
	status: number,
	code: string,
	param?: string,
): Response =>
	Response.json(
		{
			error: {
				type: 'invalid_request_error',
				code,
				message: 'private words of SciSpace',
				param: param ?? null,
				doc_url: 'https://platform.scispace.com/docs/error-codes#http-errors',
			},
		},
		{ status },
	);

export const FILE = {
	object: 'file',
	id: 'file_4r8n2k6w1q9z',
	scope_id: null,
	path: '/Trials/note.txt',
	name: 'note.txt',
	mime_type: 'text/plain',
	size_bytes: 5,
	updated_at: '2026-12-28T13:38:08.637390Z',
	version: '5e6cd86a87f2aa26',
};
export const list = (data: object[], total = data.length): Response =>
	Response.json({ object: 'list', data, total });
