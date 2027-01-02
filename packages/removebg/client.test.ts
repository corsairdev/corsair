import * as http from 'corsair/http';
import { makeRemovebgRequest } from './client';

describe('makeRemovebgRequest baseUrl', () => {
	afterEach(() => {
		jest.restoreAllMocks();
	});

	it('defaults to the official remove.bg API base URL', async () => {
		const requestSpy = jest
			.spyOn(http, 'request')
			.mockResolvedValue({ ok: true });

		await makeRemovebgRequest('/account', 'test-key', { method: 'GET' });

		expect(requestSpy).toHaveBeenCalledTimes(1);
		expect(requestSpy.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api.remove.bg/v1.0',
		);
	});

	it('uses a custom baseUrl and strips trailing slashes', async () => {
		const requestSpy = jest
			.spyOn(http, 'request')
			.mockResolvedValue({ ok: true });

		await makeRemovebgRequest('/removebg', 'test-key', {
			method: 'POST',
			body: { image_url: 'https://example.com/a.png' },
			baseUrl: 'https://api4ai.cloud/img-bg-removal/v1/rbg/v1.0///',
		});

		expect(requestSpy).toHaveBeenCalledTimes(1);
		expect(requestSpy.mock.calls[0]?.[0]?.BASE).toBe(
			'https://api4ai.cloud/img-bg-removal/v1/rbg/v1.0',
		);
	});
});
