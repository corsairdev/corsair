import { createCorsair } from 'corsair/core';
import type { QualtricsOperationId } from './index';
import { qualtrics, qualtricsEndpointSchemas } from './index';
import { cleanQualtricsOutput } from './privacy';
import fixtures from './reference-fixtures.json';

it.each(fixtures)(
	'matches the Postman route and accepts its response examples for $id',
	async ({ id, method, path, query, args, examples }) => {
		const schema = qualtricsEndpointSchemas[id as QualtricsOperationId];
		expect(schema.input.safeParse(args).success).toBe(true);
		for (const response of examples)
			expect(schema.output.safeParse(response).success).toBe(true);

		const plugin = createCorsair({
			plugins: [qualtrics({ datacenter: 'yul1', key: 'mock-token' })],
		}).qualtrics;
		const [group, verb] = id.split('.');
		const api = plugin.api as unknown as Record<
			string,
			Record<string, (args: unknown) => Promise<unknown>>
		>;
		const action = api[group ?? '']?.[verb ?? ''];
		expect(action).toBeDefined();
		const value = examples[0];
		const isBinary =
			id === 'responseFiles.download' || id === 'responseExports.download';
		jest.mocked(fetch).mockResolvedValueOnce(
			isBinary
				? new Response('file bytes', {
						headers: { 'Content-Type': 'application/octet-stream' },
					})
				: value
					? Response.json(value)
					: new Response(null, { status: 204 }),
		);
		const result = await action?.(args);
		expect(result).toBeDefined();
		if (value && !isBinary)
			expect(result).toEqual(cleanQualtricsOutput(value, []));
		const [requestUrl, request] = jest.mocked(fetch).mock.lastCall ?? [];
		const expected = new URL('https://yul1.qualtrics.com/API/v3' + path);
		for (const [field, item] of Object.entries(query))
			expected.searchParams.set(field, String(item));
		expect(String(requestUrl)).toBe(expected.toString());
		expect(request?.method).toBe(method);
		expect(new Headers(request?.headers).get('X-API-TOKEN')).toBe('mock-token');
	},
);
