import { downloadPublicFile } from 'corsair/http';
import { createClearoutOperation } from './endpoints';
import type { ClearoutOperationId } from './endpoints/operation-types';
import { CLEAROUT_OPERATION_IDS } from './endpoints/operation-types';
import type { ClearoutContext } from './index';
import fixtures from './wire-fixtures.json';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const key = 'mock-clearout-key';
const ctx = { key, options: {} } as ClearoutContext;

afterEach(() => jest.restoreAllMocks());

it('covers every operation with a wire fixture', () => {
	expect(fixtures.map(({ id }) => id).sort()).toEqual(
		[...CLEAROUT_OPERATION_IDS].sort(),
	);
});

it.each(fixtures)('sends $method for $id', async (fixture) => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (input, init) => {
			expect(String(input)).toBe(fixture.url);
			expect(init?.method).toBe(fixture.method);
			const headers = new Headers(init?.headers);
			expect(headers.get('Authorization')).toBe(
				fixture.id === 'companies.suggestDomains' ? null : `Bearer ${key}`,
			);
			if (fixture.request === 'json') {
				expect(headers.get('Content-Type')).toBe('application/json');
				expect(JSON.parse(String(init?.body))).toEqual(fixture.body);
			} else if (fixture.request === 'multipart') {
				expect(init?.body).toBeInstanceOf(FormData);
				const form = init?.body as FormData;
				const file = form.get('file') as File;
				expect(file.type).toBe('text/csv');
				expect(await file.text()).toBe(fixture.body.csv);
				expect(form.has('csv')).toBe(false);
				if (fixture.body.optimize)
					expect(form.get('optimize')).toBe(fixture.body.optimize);
			} else {
				expect(init?.body).toBeUndefined();
			}
			return Response.json(fixture.response);
		});
	const run = createClearoutOperation(fixture.id as ClearoutOperationId);
	if (
		fixture.id === 'finderLists.download' ||
		fixture.id === 'verificationLists.download'
	) {
		const url =
			'https://download.example.test/result.csv?X-Amz-Signature=synthetic';
		jest.mocked(downloadPublicFile).mockResolvedValueOnce({
			url,
			bytes: Buffer.from('a,b'),
			contentType: 'text/csv',
		});
		await expect(run(ctx, fixture.args as never)).resolves.toMatchObject({
			contentType: 'text/csv',
			byteLength: 3,
		});
		expect(downloadPublicFile).toHaveBeenCalledWith(url, {
			maxBytes: 26214400,
			timeoutMs: 60000,
		});
	} else {
		await expect(run(ctx, fixture.args as never)).resolves.toEqual(
			fixture.response,
		);
	}
	expect(fetchMock).toHaveBeenCalledTimes(1);
});
