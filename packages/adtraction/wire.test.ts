import { createCorsair } from 'corsair/core';
import { adtraction, adtractionEndpointSchemas } from './index';
import cases from './wire-cases.json';

const key = 'adtraction-wire-unit';
const client = () =>
	createCorsair({ plugins: [adtraction({ key })] }).adtraction.api;

it.each(cases)('sends the documented request for $operation', async (entry) => {
	const fetch = jest.mocked(globalThis.fetch);
	fetch.mockResolvedValueOnce(
		entry.file
			? new Response(String(entry.response), {
					status: entry.status,
					headers: { 'Content-Type': entry.file },
				})
			: Response.json(entry.response, { status: entry.status }),
	);
	const api = client();
	const [group, action] = entry.operation.split('.');
	const fn = (
		api as unknown as Record<
			string,
			Record<string, (args: unknown) => Promise<unknown>>
		>
	)[group as string]?.[action as string];
	expect(fn).toBeDefined();
	const result = await fn?.(entry.input);
	expect(fetch).toHaveBeenCalledTimes(1);
	const call = fetch.mock.calls[0];
	expect(String(call?.[0])).toBe(entry.url);
	expect(call?.[1]?.method).toBe(entry.method);
	expect(new Headers(call?.[1]?.headers).get('x-token')).toBe(key);
	const body = call?.[1]?.body;
	expect(typeof body === 'string' ? JSON.parse(body) : body).toEqual(
		entry.body ?? undefined,
	);
	const schema =
		adtractionEndpointSchemas[
			entry.operation as keyof typeof adtractionEndpointSchemas
		];
	expect(schema).toBeDefined();
	expect(schema.output.safeParse(result).success).toBe(true);
	for (const example of entry.successExamples) {
		expect(schema.output.safeParse(example).success).toBe(true);
	}
});

it('has a documented wire case for every operation', () => {
	expect(cases.map((entry) => entry.operation).sort()).toEqual(
		Object.keys(adtractionEndpointSchemas).sort(),
	);
});
