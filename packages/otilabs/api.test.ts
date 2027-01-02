/**
 * Calls the real API. Uses six lookups:
 *
 *   OTILABS_API_KEY=… npx jest api.test.ts
 */
import { ApiError } from 'corsair/http';
import { Account, Domain } from './endpoints';
import { context } from './test-support/harness';

const KEY = process.env.OTILABS_API_KEY;
const describeLive = KEY ? describe : describe.skip;
if (!KEY) console.warn('OTILABS_API_KEY is not set; the live suite is skipped');

describeLive('OTI Labs live', () => {
	const ctx = context(KEY);
	const domain = 'example.com';

	it('domain.lookup', async () => {
		const result = await Domain.lookup(ctx, { domain });
		expect(result.domain).toBe(domain);
		expect(result.registered).toBe(true);
	});

	it('domain.whois', async () => {
		const result = await Domain.whois(ctx, { domain });
		expect(result.created).toContain('1995');
	});

	it('domain.dns', async () => {
		const result = await Domain.dns(ctx, { domain });
		expect(result.A?.length).toBeGreaterThan(0);
		expect(result.NS?.length).toBeGreaterThan(0);
	});

	it('domain.ssl', async () => {
		const result = await Domain.ssl(ctx, { domain });
		expect(result.sans).toContain(domain);
	});

	it('domain.subdomains', async () => {
		const result = await Domain.subdomains(ctx, { domain, wait: true });
		expect(result.count).toBeGreaterThan(0);
	}, 60_000);

	it('domain.emailSecurity', async () => {
		const result = await Domain.emailSecurity(ctx, { domain });
		expect(result.spf?.present).toBe(true);
		expect(result.dmarc?.policy).toBe('reject');
	});

	it('account.usage', async () => {
		const result = await Account.usage(ctx, {});
		expect(result.status).toBe('active');
		expect(result).not.toHaveProperty('key');
		expect(result).not.toHaveProperty('email_hint');
	});

	it('a wrong key is refused', async () => {
		const refused = Account.usage(context('oti_wrong'), {});
		await expect(refused).rejects.toBeInstanceOf(ApiError);
		await expect(refused).rejects.toMatchObject({ status: 401 });
	});
});
