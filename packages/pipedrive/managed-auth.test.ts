import * as client from './client';
import { pipedriveAuthScheme } from './client';
import { Deals } from './endpoints';
import type { PipedriveContext } from './index';
import { pipedriveAuthConfig } from './index';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return { ...actual, logEventFromContext: jest.fn() };
});
jest.mock('./client', () => {
	const actual = jest.requireActual('./client');
	return { ...actual, makePipedriveRequest: jest.fn() };
});

const mockedRequest = jest.mocked(client.makePipedriveRequest);

describe('Pipedrive managed OAuth', () => {
	it('declares managed with the same account fields as oauth_2', () => {
		expect(pipedriveAuthConfig.managed).toEqual(pipedriveAuthConfig.oauth_2);
	});

	it('sends managed and oauth_2 tokens as bearer tokens, API tokens as x-api-token', () => {
		expect(pipedriveAuthScheme('managed')).toBe('oauth_2');
		expect(pipedriveAuthScheme('oauth_2')).toBe('oauth_2');
		expect(pipedriveAuthScheme('api_key')).toBe('api_key');
		expect(pipedriveAuthScheme(undefined)).toBe('api_key');
	});

	it('calls the API with the bearer scheme for a managed connection', async () => {
		mockedRequest.mockResolvedValue({ success: true, data: [] });
		const ctx = {
			key: 'managed-access-token',
			options: { authType: 'managed' },
			endpoints: {},
			db: {},
		} as unknown as PipedriveContext;
		await Deals.list(ctx, {});
		expect(mockedRequest).toHaveBeenCalledWith(
			'/deals',
			'managed-access-token',
			'oauth_2',
			expect.anything(),
		);
	});
});
