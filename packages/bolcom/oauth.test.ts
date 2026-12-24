import { EventEmitter } from 'node:events';
import { request } from 'node:https';
import { exchangeCodeForTokens } from 'corsair/core';
import { bolcom } from './index';

jest.mock('node:https', () => ({
	...jest.requireActual('node:https'),
	request: jest.fn(),
}));
it('exchanges an authorization code at bol with HTTP Basic and the registered redirect', async () => {
	const config = bolcom({ authType: 'oauth_2' }).oauthConfig!;
	const write = jest.fn();
	const response = Object.assign(new EventEmitter(), { statusCode: 200 });
	const req = Object.assign(new EventEmitter(), {
		write,
		end() {
			response.emit(
				'data',
				JSON.stringify({ access_token: 'example', refresh_token: 'initial' }),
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
	).resolves.toMatchObject({ refresh_token: 'initial' });
	expect(mock.mock.calls[0]?.[0]).toMatchObject({
		method: 'POST',
		hostname: 'login.bol.com',
		path: '/token',
		headers: {
			Authorization: 'Basic ' + Buffer.from('local:test').toString('base64'),
		},
	});
	expect(
		Object.fromEntries(new URLSearchParams(write.mock.calls[0]?.[0])),
	).toEqual({
		grant_type: 'authorization_code',
		code: 'code',
		redirect_uri: 'https://example.org/redirect',
	});
});
