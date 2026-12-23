import { createCorsair } from 'corsair';
import { generatedMeta } from './endpoints/generated';
import { specCases } from './endpoints/spec-cases';
import { databuddy } from './index';

const plugin = databuddy({ key: 'test-key', permissions: { mode: 'open' } });
const api = createCorsair({ plugins: [plugin], encryptDataAtRest: false })
	.databuddy.api as unknown as Record<
	string,
	Record<string, (input: unknown) => Promise<unknown>>
>;

afterEach(() => jest.restoreAllMocks());

it('has one spec case per generated route', () => {
	expect(specCases.map((c) => c.name).sort()).toEqual(
		Object.keys(generatedMeta).sort(),
	);
});

describe.each(specCases.map((c) => [c.name, c] as const))('%s', (name, c) => {
	it(`sends ${c.method} ${c.path} with the key and parses the documented response`, async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(c.response));
		const [group, action] = name.split('.') as [string, string];
		const run = api[group]?.[action];
		expect(run).toBeInstanceOf(Function);
		await expect(run?.(c.input)).resolves.toEqual(c.response);

		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(String(url)).toBe(`https://api.databuddy.cc${c.path}`);
		expect(init?.method).toBe(c.method);
		expect(new Headers(init?.headers).get('x-api-key')).toBe('test-key');
		if (c.body === null) {
			expect(init?.body ?? null).toBeNull();
		} else {
			expect(JSON.parse(String(init?.body))).toEqual(c.body);
		}
	});
});
