import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { facebookleadads, facebookleadadsScopes } from './index';

const input = { pageId: '11', formId: '22' };
it('keeps user and Page credentials separate and strips provider pagination URLs and embedded tokens', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'facebookleadads', 'north');
		const plugin = facebookleadads({
			authType: 'oauth_2',
			key: 'fallback',
			scopes: [...facebookleadadsScopes, 'pages_manage_metadata'],
		});
		expect(plugin.oauthConfig?.scopes).toContain('pages_manage_metadata');
		expect(facebookleadads().oauthConfig?.scopes).not.toContain(
			'pages_manage_metadata',
		);
		const app = createCorsair({
			plugins: [plugin],
			database: db,
			kek: Buffer.alloc(32, 2).toString('base64'),
			multiTenancy: true,
		});
		const tenant = app.withTenant('north').facebookleadads;
		const wire = jest.spyOn(globalThis, 'fetch');
		await expect(tenant.api.leads.list(input)).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		await tenant.keys.issue_new_dek();
		await tenant.keys.set_access_token('user-fixture');
		await tenant.keys.set_expires_at('1');
		await expect(tenant.api.leads.list(input)).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(wire).not.toHaveBeenCalled();
		await tenant.keys.set_expires_at(
			String(Math.floor(Date.now() / 1000) + 600),
		);
		const paging = {
			cursors: { after: 'next_1' },
			next: 'https://example.com/?access_token=private',
			previous: 'private',
		};
		wire
			.mockResolvedValueOnce(
				Response.json({ id: '11', access_token: 'page-fixture' }),
			)
			.mockResolvedValueOnce(
				Response.json({
					data: [{ id: '33', access_token: 'private' }],
					paging,
				}),
			)
			.mockResolvedValueOnce(
				Response.json({
					data: [{ id: '11', access_token: 'private' }],
					paging,
				}),
			);
		expect(await tenant.api.leads.list(input)).toEqual({
			data: [{ id: '33' }],
			paging: { cursors: paging.cursors },
		});
		expect(await tenant.api.pages.list({})).toEqual({
			data: [{ id: '11' }],
			paging: { cursors: paging.cursors },
		});
		expect(
			wire.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('Authorization'),
			),
		).toEqual([
			'Bearer user-fixture',
			'Bearer page-fixture',
			'Bearer user-fixture',
		]);
		expect(wire.mock.calls.map(([url]) => String(url)).join(' ')).not.toMatch(
			/fixture|private|field_data|ad_id/,
		);
		expect(
			new URL(String(wire.mock.calls[0]?.[0])).searchParams.get('fields'),
		).toBe('id,access_token');
		wire.mockResolvedValueOnce(
			Response.json({ id: '99', access_token: 'private' }),
		);
		await expect(tenant.api.leads.list(input)).rejects.toThrow(
			'Facebook did not return access to the selected Page.',
		);
		expect(wire).toHaveBeenCalledTimes(4);
	} finally {
		cleanup();
	}
});
it('never falls back outside the implicit default account and refuses user discovery on a Page token', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'facebookleadads', 'north');
		const app = createCorsair({
			plugins: [facebookleadads({ key: 'fallback' })],
			database: db,
			kek: Buffer.alloc(32, 2).toString('base64'),
			multiTenancy: true,
		});
		const tenant = app.withTenant('north').facebookleadads;
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ id: '11' }));
		await expect(tenant.api.connection.get({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		await expect(
			app
				.withTenant('default', { accounts: { facebookleadads: 'missing' } })
				.facebookleadads.api.connection.get({}),
		).rejects.toThrow();
		await tenant.keys.issue_new_dek();
		await tenant.keys.set_api_key('stored');
		await expect(tenant.api.pages.list({})).rejects.toThrow(
			'requires Facebook Login',
		);
		expect(wire).not.toHaveBeenCalled();
		await tenant.api.connection.get({});
		expect(
			new Headers(wire.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe('Bearer stored');
	} finally {
		cleanup();
	}
});
it('rejects path traversal, unsafe cursors, contradictory dates, unsafe URLs and preselected consent before requests', async () => {
	const api = createCorsair({ plugins: [facebookleadads({ key: 'fixture' })] })
		.facebookleadads.api;
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const args of [
		{ pageId: '../me' },
		{ after: 'https://example.org/?access_token=sample' },
		{ before: 'x', after: 'y' },
		{ since: 1, until: 1 },
	]) {
		await expect(api.leads.list({ ...input, ...args })).rejects.toThrow();
	}
	const form = {
		pageId: '11',
		name: 'Sample',
		questions: [{ type: 'EMAIL' as const }],
		privacy_policy: { url: 'https://example.org/privacy' },
	};
	await expect(
		api.forms.create({
			...form,
			privacy_policy: { url: 'https://user@example.org' },
		}),
	).rejects.toThrow();
	await expect(
		api.forms.create({
			...form,
			custom_disclaimer: {
				title: 'Terms',
				body: { text: 'Terms' },
				checkboxes: [
					{
						key: 'news',
						text: 'News',
						is_required: false,
						// @ts-expect-error Exercise the runtime guard for untyped callers.
						is_checked_by_default: true,
					},
				],
			},
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});

it('filters unexpected contact answers and attribution even if Graph sends them by default', async () => {
	const api = createCorsair({ plugins: [facebookleadads({ key: 'fixture' })] })
		.facebookleadads.api;
	const lead = {
		id: '33',
		ad_id: '44',
		field_data: [{ name: 'email', values: ['private'] }],
		custom_disclaimer_responses: [{ checkbox_key: 'news', is_checked: '' }],
	};
	const preferred = {
		id: '33',
		custom_disclaimer_responses: lead.custom_disclaimer_responses,
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [lead] }))
		.mockResolvedValueOnce(Response.json(lead));
	expect(await api.leads.list(input)).toEqual({ data: [preferred] });
	expect(
		await api.leads.get({ pageId: '11', leadId: '33', attribution: ['ad_id'] }),
	).toEqual({ ...preferred, ad_id: '44' });
});
