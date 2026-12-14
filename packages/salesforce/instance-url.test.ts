import { discoverSalesforceInstanceUrl } from './client';
import { resolveInstanceUrl } from './endpoints/shared';

jest.mock('./client', () => {
	const original = jest.requireActual('./client');
	return { ...original, discoverSalesforceInstanceUrl: jest.fn() };
});

const mockDiscover = jest.mocked(discoverSalesforceInstanceUrl);

function account(stored: string | null) {
	const state = { url: stored };
	return {
		state,
		keys: {
			get_instance_url: jest.fn(async () => state.url),
			set_instance_url: jest.fn(async (value: string) => {
				state.url = value;
			}),
		},
	};
}

describe('resolveInstanceUrl', () => {
	const originalEnv = process.env;
	beforeEach(() => {
		mockDiscover.mockReset();
		const { SALESFORCE_INSTANCE_URL: _unset, ...rest } = originalEnv;
		process.env = rest;
	});
	afterAll(() => {
		process.env = originalEnv;
	});

	it('keeps each account on its own instance when they share plugin options', async () => {
		const options = {};
		const a = account(null);
		const b = account(null);
		mockDiscover
			.mockResolvedValueOnce('https://a.my.salesforce.com')
			.mockResolvedValueOnce('https://b.my.salesforce.com');

		await expect(
			resolveInstanceUrl({ key: 'token-a', options, keys: a.keys }),
		).resolves.toBe('https://a.my.salesforce.com');
		await expect(
			resolveInstanceUrl({ key: 'token-b', options, keys: b.keys }),
		).resolves.toBe('https://b.my.salesforce.com');

		expect(options).toEqual({});
		expect(a.state.url).toBe('https://a.my.salesforce.com');
		expect(b.state.url).toBe('https://b.my.salesforce.com');
	});

	it('uses the stored URL without discovering again', async () => {
		const a = account('https://a.my.salesforce.com');

		await expect(
			resolveInstanceUrl({ key: 'token-a', options: {}, keys: a.keys }),
		).resolves.toBe('https://a.my.salesforce.com');
		expect(mockDiscover).not.toHaveBeenCalled();
	});

	it('prefers an instanceUrl set on the plugin options', async () => {
		const a = account('https://a.my.salesforce.com');

		await expect(
			resolveInstanceUrl({
				key: 'token-a',
				options: { instanceUrl: 'https://fixed.my.salesforce.com' },
				keys: a.keys,
			}),
		).resolves.toBe('https://fixed.my.salesforce.com');
	});
});
