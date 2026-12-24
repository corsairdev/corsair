import { EventEmitter } from 'node:events';
import { request } from 'node:https';
import { exchangeCodeForTokens } from 'corsair/core';
import { drupal } from './index';

jest.mock('node:https', () => ({
	...jest.requireActual('node:https'),
	request: jest.fn(),
}));
it('exchanges an authorization code at Drupal with form credentials and the registered redirect', async () => {
	const config = drupal({
		authType: 'oauth_2',
		serverUrl: 'cms.example.org/blog/admin',
	}).oauthConfig!;
	const write = jest.fn();
	const response = Object.assign(new EventEmitter(), { statusCode: 200 });
	const req = Object.assign(new EventEmitter(), {
		write,
		end() {
			response.emit(
				'data',
				JSON.stringify({ access_token: 'example', refresh_token: 'renew' }),
			);
			response.emit('end');
		},
	});
	const mock = jest.mocked(request);
	mock.mockImplementation(((
		options: object,
		receive: (res: EventEmitter) => void,
	) => {
		receive(response);
		return req;
	}) as never);
	await expect(
		exchangeCodeForTokens(
			'code',
			'local',
			'test',
			config,
			'https://example.org/redirect',
			'verifier',
		),
	).resolves.toMatchObject({ refresh_token: 'renew' });
	expect(mock.mock.calls[0]?.[0]).toMatchObject({
		method: 'POST',
		hostname: 'cms.example.org',
		path: '/blog/oauth/token',
	});
	expect(
		Object.fromEntries(new URLSearchParams(write.mock.calls[0]?.[0])),
	).toEqual({
		grant_type: 'authorization_code',
		code_verifier: 'verifier',
		client_id: 'local',
		client_secret: 'test',
		code: 'code',
		redirect_uri: 'https://example.org/redirect',
	});
});
