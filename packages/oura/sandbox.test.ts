import { z } from 'zod';
import { makeOuraRequest } from './client';
import { operations } from './endpoints/routes';

// Oura mirrors every user collection except personal_info in its test environment.
// The sandbox requires a nonempty authorization header and ignores its value.
// Three lists have two names, so each path counts once.
const mirrored = [
	...new Map(
		Object.values(operations).map((route) => [route.path, route]),
	).values(),
].filter(
	(route) =>
		route.path.startsWith('usercollection/') &&
		route.path !== 'usercollection/personal_info',
);
const lists = mirrored.filter((route) => !route.path.includes('{document_id}'));

function sandboxRead(path: string, query: Record<string, string> = {}) {
	// Each route validates its own response after this shared transport call.
	return makeOuraRequest<unknown>('sandbox/' + path, 'sandbox', { query });
}

afterEach(() => jest.restoreAllMocks());

it('covers the 18 collections and 16 individual sandbox documents in tests only', () => {
	expect(lists).toHaveLength(18);
	expect(mirrored).toHaveLength(34);
});

it.each(mirrored.map((route) => route.path))(
	'sends a synthetic request for %s',
	async (path) => {
		const resolved = path.replace('{document_id}', 'sample-id');
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({}));
		await sandboxRead(resolved);
		const [url, init] = send.mock.calls[0]!;
		expect(String(url)).toBe('https://api.ouraring.com/v2/sandbox/' + resolved);
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer sandbox',
		);
	},
);

// Run against synthetic records only. CI stays offline.
const live = process.env.OURA_TEST_SANDBOX === '1' ? it : it.skip;
live.each(lists.map((route) => [route.path, route] as const))(
	'validates Oura sandbox list %s',
	async (path, route) => {
		const query: Record<string, string> = {};
		if ('start_date' in route.input.shape) {
			query.start_date = '2026-01-01';
			query.end_date = '2026-01-02';
		} else if ('start_datetime' in route.input.shape) {
			query.start_datetime = '2026-01-01T00:00:00Z';
			query.end_datetime = '2026-01-01T01:00:00Z';
		}
		const response = await sandboxRead(path, query);
		expect(route.output.safeParse(response).success).toBe(true);
	},
);

// Opt in separately because Oura's sandbox can return 500 even for IDs from its own lists.
const liveDocument =
	process.env.OURA_TEST_SANDBOX_DOCUMENTS === '1' ? it : it.skip;
liveDocument.each(
	mirrored
		.filter((route) => route.path.includes('{document_id}'))
		.map((route) => [route.path, route] as const),
)('validates Oura sandbox document %s', async (path, route) => {
	const collection = path.split('/{document_id}')[0]!;
	const page = await sandboxRead(collection);
	const first = z
		.object({ data: z.array(z.object({ id: z.string().min(1) })).min(1) })
		.parse(page).data[0]!;
	const result = await sandboxRead(
		collection + '/' + encodeURIComponent(first.id),
	);
	expect(route.output.safeParse(result).success).toBe(true);
});
