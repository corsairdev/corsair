// Rippling's own guide examples, sent and read back as written (developer.rippling.com/documentation:
// api-tokens, pagination, versioning).
import { RIPPLING_API_VERSION } from './client';
import { createRipplingOperation } from './endpoints';
import type { RipplingContext } from './index';

const KEY = 'rippling-test-token-v1d2c9';
let sent: { url: string; headers: Headers }[] = [];

function context(): RipplingContext {
	return {
		key: KEY,
		options: { authType: 'api_key' },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as RipplingContext;
}

// `unknown` because each reply is Rippling's documented JSON.
function replies(...bodies: unknown[]) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			headers: new Headers(init?.headers ?? request?.headers),
		});
		return new Response(JSON.stringify(bodies[call++] ?? {}), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

describe("Rippling's guide examples", () => {
	it('sends the api-tokens guide request: GET /users with limit=25 and the Bearer token', async () => {
		replies({ results: [], next_link: null });
		await createRipplingOperation('users.list')(context(), { limit: 25 });
		const url = new URL(sent[0]?.url ?? '');
		expect(`${url.origin}${url.pathname.replace(/\/$/, '')}`).toBe(
			'https://rest.ripplingapis.com/users',
		);
		expect(url.searchParams.get('limit')).toBe('25');
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
	});

	it('pins the version with the Rippling-Api-Version header (versioning guide, option B)', async () => {
		replies({ results: [], next_link: null });
		await createRipplingOperation('users.list')(context(), {});
		expect(RIPPLING_API_VERSION).toMatch(/^\d{4}-\d{2}-\d{2}$/);
		expect(sent[0]?.headers.get('rippling-api-version')).toBe(
			RIPPLING_API_VERSION,
		);
	});

	it("reads the pagination guide's next_link cursor and sends it back", async () => {
		replies(
			{
				results: [],
				next_link:
					'https://rest.ripplingapis.com/users?cursor=cD01ODNmZDg5MDA1ZWQyMzNmOGYxZGY0Zjk%3D&limit=25',
			},
			{ results: [], next_link: null },
		);
		const first = await createRipplingOperation('users.list')(context(), {
			limit: 25,
		});
		expect(first.next_cursor).toBe('cD01ODNmZDg5MDA1ZWQyMzNmOGYxZGY0Zjk=');
		await createRipplingOperation('users.list')(context(), {
			limit: 25,
			cursor: first.next_cursor ?? undefined,
		});
		const next = new URL(sent[1]?.url ?? '');
		expect(next.searchParams.get('cursor')).toBe(
			'cD01ODNmZDg5MDA1ZWQyMzNmOGYxZGY0Zjk=',
		);
		expect(next.searchParams.get('limit')).toBe('25');
	});
});
