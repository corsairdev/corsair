import { createCorsair } from 'corsair/core';
import { pigment } from './index';

const applicationId = '057f8f30-a9a0-4daf-becd-eadc08af93ae';
const configurationId = '3e904a36-bad3-413a-9db1-204d7911be57';
const dataFlowId = '33d0d7d0-6125-47c4-b36a-882f4ed53b33';
const reason = 'Invalid cursor: expected letters or digits.';

describe('Pigment public API contract', () => {
	afterEach(() => jest.restoreAllMocks());

	it('uses the credential for each operation group through createCorsair', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json([]))
			.mockResolvedValueOnce(Response.json([]));
		const corsair = createCorsair({
			plugins: [
				pigment({ key: 'mock-model-key', dataFlowsKey: 'mock-flow-key' }),
			],
		});
		await corsair.pigment.api.metadata.listApplications({});
		await corsair.pigment.api.dataFlows.list({ applicationId });
		expect(
			new Headers(fetchMock.mock.calls[0]?.[1]?.headers).get('Authorization'),
		).toBe('Bearer mock-model-key');
		expect(
			new Headers(fetchMock.mock.calls[1]?.[1]?.headers).get('Authorization'),
		).toBe('Bearer mock-flow-key');
	});

	it.each(['', ' ', '-'])(
		'preserves the provider reason when a cursor contains only %j',
		async (cursor) => {
			const fetchMock = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json({ error: reason }, { status: 400 }),
				);
			const corsair = createCorsair({
				plugins: [pigment({ filesKey: 'mock-files-key' })],
			});
			await expect(
				corsair.pigment.api.files.list({ applicationId, cursor }),
			).rejects.toThrow(`Pigment 400: ${reason}`);
			expect(
				new URL(String(fetchMock.mock.calls[0]?.[0])).searchParams.get(
					'cursor',
				),
			).toBe(cursor);
		},
	);

	it('uploads the exact CSV bytes', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ importId: configurationId }));
		const corsair = createCorsair({
			plugins: [pigment({ importKey: 'mock-import-key' })],
		});
		const csv = 'region,amount\nNorth,120\n';
		await corsair.pigment.api.imports.uploadCsv({
			configurationId,
			file: { base64: Buffer.from(csv).toString('base64') },
		});
		const init = fetchMock.mock.calls[0]?.[1];
		expect(new Headers(init?.headers).get('Content-Type')).toBe('text/csv');
		expect(init?.body).toBeInstanceOf(Blob);
		expect(await (init?.body as Blob).text()).toBe(csv);
	});

	it('returns a confirmed completion and masks a key in an unexpected response', async () => {
		const key = 'mock-flow-key';
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response('unexpected format ' + key, { status: 202 }),
			);
		const corsair = createCorsair({
			plugins: [pigment({ dataFlowsKey: key })],
		});
		await expect(
			corsair.pigment.api.dataFlows.trigger({ dataFlowId }),
		).resolves.toEqual({
			success: true,
			status: 202,
			body: 'unexpected format [REDACTED]',
		});
	});
});
