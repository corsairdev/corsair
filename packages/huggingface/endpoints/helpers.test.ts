import { req } from './helpers';

function respond(status: number) {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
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

	it('explains a 401 on notifications for a sign-in token', async () => {
		respond(401);
		await expect(
			req({ key: 'hf_oauth', authType: 'managed' }, '/api/notifications', {
				method: 'GET',
			}),
		).rejects.toMatchObject({
			name: 'HuggingFaceAPIError',
			code: 'oauth_scope_unavailable',
		});
	});

	it('explains a 401 on notification settings for an OAuth token', async () => {
		respond(401);
		await expect(
			req(
				{ key: 'hf_oauth', authType: 'oauth_2' },
				'/api/settings/notifications',
				{ method: 'PATCH', body: { notifications: {} } },
			),
		).rejects.toMatchObject({ code: 'oauth_scope_unavailable' });
	});

	it('keeps the plain 401 for an access token', async () => {
		respond(401);
		await expect(
			req({ key: 'hf_bad', authType: 'api_key' }, '/api/notifications', {
				method: 'GET',
			}),
		).rejects.toMatchObject({ name: 'ApiError', status: 401 });
	});

	it('keeps the plain 401 on routes a scope covers', async () => {
		respond(401);
		await expect(
			req({ key: 'hf_oauth', authType: 'managed' }, '/api/settings/webhooks', {
				method: 'GET',
			}),
		).rejects.toMatchObject({ name: 'ApiError', status: 401 });
	});
});
