import { AuthMissingError } from 'corsair/core';
import { getresponse } from './index';

// Rule 13 / X19: plugin options belong to the default tenant; a named tenant
// uses its own stored key, environment and domain, which also win over the
// options for the default tenant when it has them stored.

type Stored = {
	api_key?: string;
	environment?: string;
	domain?: string;
};

function keyBuilderOf(plugin: ReturnType<typeof getresponse>) {
	return plugin.keyBuilder as unknown as (
		ctx: unknown,
		source: 'endpoint' | 'webhook',
	) => Promise<string>;
}

function tenant(tenantId: string, stored: Stored) {
	const get = (value?: string) => () => Promise.resolve(value);
	return {
		tenantId,
		authType: 'api_key',
		keys: {
			get_api_key: get(stored.api_key),
			get_environment: get(stored.environment),
			get_domain: get(stored.domain),
		},
	};
}

const MAX_OPTIONS = {
	key: 'option-key',
	environment: 'max-us',
	domain: 'options.contoso.com',
} as const;

describe('getresponse tenants', () => {
	it("gives a named tenant its stored key, environment and domain, never the options'", async () => {
		const build = keyBuilderOf(getresponse(MAX_OPTIONS));
		const credential = JSON.parse(
			await build(
				tenant('acme', {
					api_key: 'acme-key',
					environment: 'max-pl',
					domain: 'acme.contoso.pl',
				}),
				'endpoint',
			),
		);
		expect(credential).toEqual({
			key: 'acme-key',
			auth: 'api_key',
			environment: 'max-pl',
			domain: 'acme.contoso.pl',
		});
	});

	it('a named tenant with only a key stored is a standard account, not the MAX options', async () => {
		const build = keyBuilderOf(getresponse(MAX_OPTIONS));
		const credential = JSON.parse(
			await build(tenant('globex', { api_key: 'globex-key' }), 'endpoint'),
		);
		expect(credential).toEqual({
			key: 'globex-key',
			auth: 'api_key',
			environment: 'getresponse',
		});
	});

	it('a named tenant with nothing stored must connect: the option key is not lent to it', async () => {
		const build = keyBuilderOf(getresponse(MAX_OPTIONS));
		await expect(
			build(tenant('initech', {}), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('the default tenant uses the option key with the option environment and domain', async () => {
		const build = keyBuilderOf(getresponse(MAX_OPTIONS));
		const credential = JSON.parse(
			await build(
				tenant('default', {
					environment: 'max-pl',
					domain: 'stored.contoso.pl',
				}),
				'endpoint',
			),
		);
		expect(credential).toEqual({
			key: 'option-key',
			auth: 'api_key',
			environment: 'max-us',
			domain: 'options.contoso.com',
		});
	});

	it("the default tenant's stored key brings its stored environment, over the options", async () => {
		const build = keyBuilderOf(
			getresponse({ environment: 'max-us', domain: 'options.contoso.com' }),
		);
		const credential = JSON.parse(
			await build(
				tenant('default', {
					api_key: 'stored-key',
					environment: 'max-pl',
					domain: 'stored.contoso.pl',
				}),
				'endpoint',
			),
		);
		expect(credential).toEqual({
			key: 'stored-key',
			auth: 'api_key',
			environment: 'max-pl',
			domain: 'stored.contoso.pl',
		});
	});

	it('refuses an environment it does not know', async () => {
		const build = keyBuilderOf(getresponse());
		await expect(
			build(
				tenant('acme', { api_key: 'acme-key', environment: 'max-de' }),
				'endpoint',
			),
		).rejects.toThrow(/environment/i);
	});
});
