import { AuthMissingError } from 'corsair/core';
import { mailchimp } from './index';

describe('mailchimp keyBuilder with an OAuth token', () => {
	const realFetch = global.fetch;
	afterEach(() => {
		global.fetch = realFetch;
	});

	function build(accessToken: string) {
		const plugin = mailchimp({ authType: 'oauth_2' });
		type Ctx = Parameters<NonNullable<typeof plugin.keyBuilder>>[0];
		const ctx = {
			authType: 'oauth_2',
			options: plugin.options,
			tenantId: 'tenant-1',
			keys: { get_access_token: async () => accessToken },
		} as unknown as Ctx;
		return plugin.keyBuilder?.(ctx, 'endpoint');
	}

	it('asks for a reconnect when Mailchimp refuses the token', async () => {
		global.fetch = (async () =>
			({ ok: false, status: 401 }) as Response) as typeof fetch;

		await expect(build('revoked-token')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	});

	it('keeps other metadata failures as they are', async () => {
		global.fetch = (async () =>
			({ ok: false, status: 503 }) as Response) as typeof fetch;

		await expect(build('token-503')).rejects.toThrow('HTTP 503');
	});
});
