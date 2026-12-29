import { callAdaptivePlanning } from './client';

describe('Workday Adaptive Planning throttling', () => {
	afterEach(() => jest.restoreAllMocks());
	const context = { key: JSON.stringify({ token: 'mock-token' }), options: {} };

	it('honors a short Retry-After', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
			)
			.mockResolvedValueOnce(new Response('<response success="true"/>'));
		await expect(
			callAdaptivePlanning(context, 'exportVersions', { content: '' }),
		).resolves.toMatchObject({ success: true });
		expect(fetchMock).toHaveBeenCalledTimes(2);
	});

	it('returns a long Retry-After without waiting', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(null, { status: 429, headers: { 'Retry-After': '120' } }),
			);
		await expect(
			callAdaptivePlanning(context, 'exportVersions', { content: '' }),
		).rejects.toMatchObject({ status: 429, retryAfter: 120_000 });
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});
