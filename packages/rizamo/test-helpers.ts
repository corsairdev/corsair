import type { RizamoContext } from './index';

export type Call = {
	method: string;
	url: URL;
	headers: Headers;
	// unknown: the JSON a test sent, compared as a whole.
	body: unknown;
};

/** Answers every request with `status` and `body`, and records what was sent. */
export function fakeRizamo(
	// unknown: any JSON a test wants back.
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
): Call[] {
	const calls: Call[] = [];
	global.fetch = jest.fn(async (input: string | URL | Request, init = {}) => {
		calls.push({
			method: init.method ?? 'GET',
			url: new URL(String(input)),
			headers: new Headers(init.headers),
			body: typeof init.body === 'string' ? JSON.parse(init.body) : undefined,
		});
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json', ...headers },
		});
	});
	return calls;
}

export const API_KEY = 'rz_live_test_only';

/** A context with a store that records what it is given. */
export function fakeContext() {
	const store = () => ({
		upsertByEntityId: jest.fn().mockResolvedValue(undefined),
		deleteByEntityId: jest.fn().mockResolvedValue(undefined),
	});
	const db = { profiles: store(), accounts: store(), posts: store() };
	// unknown: the endpoints read only the key and the store.
	const ctx = { key: API_KEY, options: {}, db } as unknown as RizamoContext;
	return { ctx, db };
}

/** The error an action ends with. unknown: its answer is never looked at. */
export async function errorOf(action: Promise<unknown>): Promise<Error> {
	try {
		await action;
	} catch (error) {
		if (error instanceof Error) return error;
	}
	throw new Error('Expected the call to fail');
}
