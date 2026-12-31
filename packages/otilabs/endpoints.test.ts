import { OTILABS_TIMEOUT_MS, OtiLabsAPIError } from './client';
import { Account, Domain } from './endpoints';
import { context, fakeFetch } from './test-support/harness';
import { recorded } from './test-support/recorded';

let net: ReturnType<typeof fakeFetch>;
beforeEach(() => {
	net = fakeFetch();
});
afterEach(() => net.restore());

const example = { domain: 'example.com' };

describe('each endpoint calls its own route and returns the whole answer', () => {
	it('domain.lookup', async () => {
		net.answer({ body: recorded.lookup });
		await expect(Domain.lookup(context(), example)).resolves.toEqual(
			recorded.lookup,
		);
		expect(net.sent).toHaveLength(1);
		expect(net.sent[0]?.url).toBe('https://oti-labs.com/lookup/example.com');
		expect(net.sent[0]?.method).toBe('GET');
	});

	it('domain.whois', async () => {
		net.answer({ body: recorded.whois });
		await expect(Domain.whois(context(), example)).resolves.toEqual(
			recorded.whois,
		);
		expect(net.sent[0]?.url).toBe(
			'https://oti-labs.com/domain/example.com/whois',
		);
	});

	it('domain.dns', async () => {
		net.answer({ body: recorded.dns });
		await expect(Domain.dns(context(), example)).resolves.toEqual(recorded.dns);
		expect(net.sent[0]?.url).toBe(
			'https://oti-labs.com/domain/example.com/dns',
		);
	});

	it('domain.ssl', async () => {
		net.answer({ body: recorded.ssl });
		await expect(Domain.ssl(context(), example)).resolves.toEqual(recorded.ssl);
		expect(net.sent[0]?.url).toBe(
			'https://oti-labs.com/domain/example.com/ssl',
		);
	});

	it('domain.subdomains', async () => {
		net.answer({ body: recorded.subdomains });
		await expect(Domain.subdomains(context(), example)).resolves.toEqual(
			recorded.subdomains,
		);
		expect(net.sent[0]?.url).toBe(
			'https://oti-labs.com/domain/example.com/subdomains',
		);
	});

	it('domain.emailSecurity', async () => {
		net.answer({ body: recorded.emailSecurity });
		await expect(Domain.emailSecurity(context(), example)).resolves.toEqual(
			recorded.emailSecurity,
		);
		expect(net.sent[0]?.url).toBe(
			'https://oti-labs.com/domain/example.com/email-security',
		);
	});

	it('account.usage, without the key hint and the email address', async () => {
		const usage = {
			status: 'active',
			unlimited: false,
			credits_remaining: 990,
			credits_paid: 0,
			free_monthly: 1000,
			free_left: 990,
			free_renews: '2027-01-01',
			created_at: '2026-12-30T10:00:00Z',
			last_used_at: null,
			used_today: 10,
			used_last_30_days: 10,
			used_total: 10,
			usage: [{ day: '2026-12-30', count: 10 }],
		};
		net.answer({
			body: { ...usage, key: 'oti_ab…yz', email_hint: 'a***@example.com' },
		});
		await expect(Account.usage(context(), {})).resolves.toEqual(usage);
		expect(net.sent[0]?.url).toBe('https://oti-labs.com/key/status');
	});
});

describe('requests', () => {
	it('sends the key from the context as a bearer token, never in the URL', async () => {
		net.answer({ body: recorded.dns });
		await Domain.dns(context('oti_from_context'), example);
		expect(net.sent[0]?.headers.get('authorization')).toBe(
			'Bearer oti_from_context',
		);
		expect(net.sent[0]?.url).not.toContain('oti_from_context');
	});

	it('sends wait=1 only when asked to wait', async () => {
		const { lookup, subdomains } = recorded;
		net.answer({ body: lookup }, { body: lookup });
		await Domain.lookup(context(), { ...example, wait: true });
		await Domain.lookup(context(), { ...example, wait: false });
		net.answer({ body: subdomains }, { body: subdomains });
		await Domain.subdomains(context(), { ...example, wait: true });
		await Domain.subdomains(context(), example);
		expect(net.sent.map((s) => new URL(s.url).search)).toEqual([
			'?wait=1',
			'',
			'?wait=1',
			'',
		]);
	});

	it('ignores spaces and a line break around a pasted key', async () => {
		net.answer({ body: recorded.dns });
		await Domain.dns(context(' oti_pasted\n'), example);
		expect(net.sent[0]?.headers.get('authorization')).toBe('Bearer oti_pasted');
	});

	it.each(['oti_one\noti_two', 'oti_…yz', ' '])(
		'refuses the key %p without quoting it',
		async (key) => {
			const refused = Domain.dns(context(key), example);
			await expect(refused).rejects.toBeInstanceOf(OtiLabsAPIError);
			await expect(refused).rejects.not.toThrow('oti_');
			expect(net.sent).toHaveLength(0);
		},
	);

	it('names an option it does not know instead of dropping it', async () => {
		const misspelled = { ...example, wiat: true };
		await expect(Domain.lookup(context(), misspelled)).rejects.toThrow('wiat');
		// @ts-expect-error: account.usage takes no options.
		const usage = Account.usage(context(), { domain: 'example.com' });
		await expect(usage).rejects.toThrow('domain');
		expect(net.sent).toHaveLength(0);
	});

	it('allows more time than the slowest search takes', () => {
		expect(OTILABS_TIMEOUT_MS).toBeGreaterThan(25_000);
	});

	it('tidies case and spaces', async () => {
		net.answer({ body: recorded.dns });
		await Domain.dns(context(), { domain: '  Example.COM ' });
		expect(net.sent[0]?.url).toBe(
			'https://oti-labs.com/domain/example.com/dns',
		);
	});

	it.each([
		'',
		'localhost',
		'https://example.com',
		'example.com/path',
		'example.com/../../key',
		'user@example.com',
		'-bad.com',
		'bad-.com',
		'a..com',
		'192.0.2.1',
		'bücher.de',
		`${'a'.repeat(64)}.com`,
		`${'a.'.repeat(126)}com`,
	])('refuses %p before it costs a lookup', async (domain) => {
		const refused = Domain.dns(context(), { domain });
		await expect(refused).rejects.toBeInstanceOf(OtiLabsAPIError);
		await expect(refused).rejects.toThrow('Invalid domain.dns input. `domain`');
		expect(net.sent).toHaveLength(0);
	});

	it('names the argument that is wrong, without its value', async () => {
		// unknown: a caller without types can pass anything.
		const failure = (input: unknown) =>
			Domain.subdomains(
				context(),
				input as Parameters<typeof Domain.subdomains>[1],
			).then(
				() => 'no error',
				(e: Error) => e.message,
			);
		expect(await failure({})).toContain('`domain`');
		expect(await failure({ domain: 'secret.example/x' })).not.toContain(
			'secret',
		);
		const both = await failure({ domain: 'https://example.com', wait: 'yes' });
		expect(both).toContain('`domain`: Use a bare domain such as example.com');
		expect(both).toContain('`wait`: ');
		const unknownNames = await failure({ ...example, wiat: 1, 'a@b.co': 1 });
		expect(unknownNames).toContain('there is no argument `wiat`');
		expect(unknownNames).not.toContain('a@b.co');
		expect(net.sent).toHaveLength(0);
	});

	it.each(['mail.example.com', 'xn--bcher-kva.de', 'a.co', '3m.com'])(
		'accepts %p',
		async (domain) => {
			net.answer({ body: recorded.dns });
			await Domain.dns(context(), { domain });
			expect(net.sent[0]?.url).toBe(
				`https://oti-labs.com/domain/${domain}/dns`,
			);
		},
	);
});

describe('answers with something missing', () => {
	it('returns an unregistered domain as an answer', async () => {
		net.answer({ body: recorded.lookupUnregistered });
		const result = await Domain.lookup(context(), example);
		expect(result.registered).toBe(false);
		expect(result.whois.error).toContain('not registered');
		expect(result.subdomains.count).toBe(0);
	});

	it('keeps null for a registry that gives no registrar or dates', async () => {
		net.answer({ body: recorded.whoisSparse });
		const result = await Domain.whois(context(), { domain: 'denic.de' });
		expect(result).toMatchObject({
			registrar: null,
			created: null,
			expires: null,
		});
		expect(result.nameservers).toHaveLength(2);
	});

	it('passes on why a part could not be read', async () => {
		net.answer(
			{ body: recorded.whoisUnreadable },
			{ body: recorded.sslMissing },
		);
		const whois = await Domain.whois(context(), { domain: 'google.es' });
		expect(whois.error).toBeTruthy();
		expect(whois.attempts?.length).toBeGreaterThan(0);
		const ssl = await Domain.ssl(context(), { domain: 'mail.example.com' });
		expect(ssl.error).toContain('no DNS records');
	});

	it('accepts a subdomain search that is still running', async () => {
		net.answer({ body: recorded.subdomainsStillSearching });
		const result = await Domain.subdomains(context(), { domain: 'iana.org' });
		expect(result.live_count).toBeNull();
		expect(result.live).toBeUndefined();
		expect(result.count).toBeGreaterThan(0);
	});

	it('shows which domain a hostname inherits its DMARC policy from', async () => {
		net.answer({ body: recorded.emailSecurityInherited });
		const result = await Domain.emailSecurity(context(), {
			domain: 'mail.example.com',
		});
		expect(result.dmarc).toMatchObject({
			present: false,
			policy: 'reject',
			inherited_from: 'example.com',
		});
	});

	it('refuses an answer that is not the documented shape', async () => {
		net.answer({ body: { A: 'not a list' } });
		const failed = Domain.dns(context(), example);
		await expect(failed).rejects.toBeInstanceOf(OtiLabsAPIError);
		await expect(failed).rejects.toThrow('unexpected answer (A)');
	});

	it('names the wrong field but not the address it belongs to', async () => {
		net.answer({ body: { networks: { '192.0.2.1': { asn: 'x' } } } });
		await expect(Domain.dns(context(), example)).rejects.toThrow(
			'unexpected answer (networks.*.asn)',
		);
	});
});
