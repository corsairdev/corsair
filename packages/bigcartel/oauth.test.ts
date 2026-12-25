import { EventEmitter } from 'node:events';
import { request } from 'node:https';
import { exchangeCodeForTokens } from 'corsair/core';
import { bigcartel } from './index';

jest.mock('node:https', () => ({
	...jest.requireActual('node:https'),
	request: jest.fn(),
}));
it('exchanges an authorization code at Big Cartel with form credentials and the registered redirect', async () => {
	const config = bigcartel({ authType: 'oauth_2' }).oauthConfig!;
	const write = jest.fn();
	const response = Object.assign(new EventEmitter(), { statusCode: 200 });
	const req = Object.assign(new EventEmitter(), {
		write,
		end() {
			response.emit(
				'data',
				JSON.stringify({ access_token: 'example', account_id: 12345 }),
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
		),
	).resolves.toMatchObject({ account_id: 12345 });
	expect(mock.mock.calls[0]?.[0]).toMatchObject({
		method: 'POST',
		hostname: 'api.bigcartel.com',
		path: '/oauth/token',
	});
	expect(
		Object.fromEntries(new URLSearchParams(write.mock.calls[0]?.[0])),
	).toEqual({
		grant_type: 'authorization_code',
		client_id: 'local',
		client_secret: 'test',
		code: 'code',
		redirect_uri: 'https://example.org/redirect',
	});
});
