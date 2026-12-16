import { req } from './helpers';

function respond(status: number) {
	return jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(JSON.stringify({ error: 'Invalid credentials' }), {
			status,
			statusText: 'Unauthorized',
			headers: { 'Content-Type': 'application/json' },
		}),
	);
}

describe('req: routes no Hugging Face sign-in scope covers', () => {
	afterEach(() => {
		jest.restoreAllMocks();
	});

	it.each([
		['managed', '/api/notifications'],
		['oauth_2', '/api/settings/notifications'],
		['managed', '/api/settings/watch'],
	])(
		'refuses a %s account on %s without calling Hugging Face',
		async (authType, endpoint) => {
			const fetchSpy = respond(401);
			await expect(
				req({ key: 'hf_oauth', authType }, endpoint, { method: 'GET' }),
			).rejects.toMatchObject({
				name: 'HuggingFaceAPIError',
				code: 'oauth_scope_unavailable',
			});
			expect(fetchSpy).not.toHaveBeenCalled();
		},
	);

	it('sends the call when options.key overrides the sign-in token', async () => {
		const fetchSpy = respond(401);
		await expect(
			req(
				{
					key: 'hf_personal',
					authType: 'oauth_2',
					options: { key: 'hf_personal' },
				},
				'/api/notifications',
				{ method: 'GET' },
			),
		).rejects.toMatchObject({ name: 'ApiError', status: 401 });
		expect(fetchSpy).toHaveBeenCalledTimes(1);
	});

	it('lets core ApiError through unchanged for an access token', async () => {
		respond(401);
		await expect(
			req({ key: 'hf_bad', authType: 'api_key' }, '/api/notifications', {
				method: 'GET',
			}),
		).rejects.toMatchObject({ name: 'ApiError', status: 401 });
	});

	it('lets core ApiError through unchanged on routes a scope covers', async () => {
		respond(401);
		await expect(
			req({ key: 'hf_oauth', authType: 'managed' }, '/api/settings/webhooks', {
				method: 'GET',
			}),
		).rejects.toMatchObject({ name: 'ApiError', status: 401 });
	});
});
