import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import manifest from './agiloft-manifest.json';
import { AGILOFT_OPERATION_IDS, createAgiloftOperation } from './endpoints';
import { AgiloftManifestSchema } from './endpoints/manifest';
import type { AgiloftContext } from './index';
import { agiloft } from './index';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';

const host = 'tenant.agiloft.com';
const base = `https://${host}`;
const kb = 'Demo Contracts';
const token = 'mock-agiloft-session';
const ctx = { key: JSON.stringify([host, kb, token]) } as AgiloftContext;
const table = { table: 'contract' };
const row = { ...table, id: 101 };

// The wire names and response shapes are transcribed from the public REST
// operation pages. The dynamic payloads represent one synthetic knowledgebase.
const routes = [
	[
		'records.create',
		'POST',
		'EWCreate/.json',
		{ ...table, fields: { summary: 'Fixture', channel: ['Email', 'Phone'] } },
		{ $table: 'contract', summary: 'Fixture', channel: ['Email', 'Phone'] },
		{ success: true, result: { id: 101 } },
	],
	[
		'records.get',
		'GET',
		'EWRead/.json',
		row,
		{ $table: 'contract', id: '101' },
		{ success: true, result: { id: 101, summary: 'Fixture' } },
	],
	[
		'records.update',
		'POST',
		'EWUpdate/.json',
		{ ...row, fields: { summary: 'Updated' } },
		{ $table: 'contract', id: '101', summary: 'Updated' },
		{ success: true, result: { id: 101, summary: 'Updated' } },
	],
	[
		'records.upsert',
		'POST',
		'EWUpsert/.json',
		{
			...table,
			query: "external_id='fixture-1'",
			fields: { summary: 'Fixture' },
		},
		{
			$table: 'contract',
			$query: "external_id='fixture-1'",
			summary: 'Fixture',
		},
		{ success: true, result: { id: 101 } },
	],
	[
		'records.delete',
		'POST',
		'EWDelete/.json',
		{ ...table, ids: [101, 102], deleteRule: 'ERROR_IF_DEPENDANTS' },
		{
			$table: 'contract',
			id: ['101', '102'],
			deleteRule: 'ERROR_IF_DEPENDANTS',
		},
		null,
	],
	[
		'records.search',
		'GET',
		'EWSearch/.json',
		{
			...table,
			query: "status='Active'",
			savedSearch: 'My contracts',
			fields: ['id', 'summary'],
			page: 0,
			limit: 20,
		},
		{
			$table: 'contract',
			query: "status='Active'",
			search: 'My contracts',
			field: ['id', 'summary'],
			page: '0',
			limit: '20',
		},
		{ success: true, result: [{ id: 101 }], length: 1 },
	],
	[
		'tables.list',
		'GET',
		'EWTable/.json',
		{ ...table, includeLinkedInfo: true, skipColumnsInfo: false },
		{ table: 'contract', includelinkedinfo: 'true', skipColumnsInfo: 'false' },
		{
			success: true,
			result: [{ table: 'contract', columns: ['id', 'summary'] }],
		},
	],
	[
		'tables.listSavedSearches',
		'GET',
		'EWSavedSearch/.json',
		table,
		{ $table: 'contract' },
		{
			success: true,
			result: [{ id: 101, label: 'My contracts', name: 'contract|mine' }],
		},
	],
	[
		'tables.getChoiceId',
		'GET',
		'EWGetChoiceLineId/.json',
		{ ...table, field: 'status', value: 'Active' },
		{ $table: 'contract', field: 'status', value: 'Active' },
		{ success: true, result: { choiceLineId: 1 } },
	],
	[
		'locks.get',
		'GET',
		'EWLock',
		row,
		{ $table: 'contract', id: '101' },
		{ id: 101, table_id: 201, lock_status: 'NO_LOCK' },
	],
	[
		'locks.acquire',
		'PUT',
		'EWLock',
		row,
		{ $table: 'contract', id: '101' },
		{
			id: 101,
			table_id: 201,
			lock_status: 'LOCKED',
			lock_expires_in_minutes: 15,
		},
	],
	[
		'locks.release',
		'DELETE',
		'EWLock',
		row,
		{ $table: 'contract', id: '101' },
		{ id: 101, table_id: 201, lock_status: 'NO_LOCK' },
	],
	[
		'attachments.list',
		'GET',
		'EWAttachInfo/.json',
		{ ...row, field: 'attached_file' },
		{ $table: 'contract', id: '101', field: 'attached_file' },
		{
			success: true,
			result: [{ fileName: 'Fixture.pdf', size: 21, filePosition: 0 }],
		},
	],
	[
		'actions.run',
		'POST',
		'async/EWActionButton/.json',
		{ ...row, name: 'ab_review' },
		{ $table: 'contract', id: '101', name: 'ab_review' },
		{ success: true, result: { id: 101, EWCALLBACK_ID: '102_1' } },
	],
	[
		'jobs.get',
		'GET',
		'EWAsyncStatus',
		{ ...table, callbackId: '102_1' },
		{ $table: 'contract', callback_id: '102_1' },
		null,
	],
	[
		'webhookSubscriptions.list',
		'GET',
		'webhooks',
		{
			status: 'Active',
			eventType: 'Update',
			table: 'contract',
			field: 'title',
		},
		{
			byStatus: 'Active',
			byEventType: 'Update',
			byTable: 'contract',
			byField: 'title',
		},
		[{ webhook_id: 1, table_name: 'contract' }],
	],
] as const;

it('covers all operations and validates the manifest', () => {
	expect(AgiloftManifestSchema.safeParse(manifest).success).toBe(true);
	expect(routes.map(([id]) => id).sort()).toEqual(
		[...AGILOFT_OPERATION_IDS].sort(),
	);
});

it.each(routes)(
	'%s sends the published form or query parameters',
	async (id, method, route, args, expected, reply) => {
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				reply === null ? new Response(null) : Response.json(reply),
			);
		const call = createAgiloftOperation(id) as (
			ctx: AgiloftContext,
			args: object,
		) => Promise<unknown>;
		const result = await call(ctx, args);
		const [url, init] = send.mock.calls[0] ?? [];
		const parsed = new URL(String(url));
		expect(parsed.origin).toBe(base);
		expect(parsed.pathname).toBe(`/ewws/${route}`);
		expect(init?.method).toBe(method);
		expect(init?.redirect).toBe('error');
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe(`Bearer ${token}`);
		const parameters =
			method === 'POST'
				? new URLSearchParams(String(init?.body))
				: parsed.searchParams;
		if (method === 'POST') {
			expect(headers.get('content-type')).toBe(
				'application/x-www-form-urlencoded',
			);
			expect(parsed.search).toBe('');
		}
		if (id !== 'webhookSubscriptions.list') {
			expect(parameters.get('$KB')).toBe(kb);
			expect(parameters.get('$lang')).toBe('en');
			if (route.endsWith('/.json'))
				expect(parameters.get('err_code_resp')).toBe('1');
		}
		for (const [key, value] of Object.entries(expected)) {
			expect(parameters.getAll(key)).toEqual(
				Array.isArray(value) ? value : [value],
			);
		}
		expect(result).toEqual(
			id === 'jobs.get'
				? { ok: true, status: 200, state: 'complete' }
				: (reply ?? { ok: true, status: 200 }),
		);
	},
);

it('interprets documented callback status codes without retrying terminal failures', async () => {
	const call = createAgiloftOperation('jobs.get');
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }))
		.mockResolvedValueOnce(new Response(null, { status: 202 }))
		.mockResolvedValueOnce(new Response(null, { status: 501 }))
		.mockResolvedValueOnce(new Response(null, { status: 523 }));
	for (const [status, state] of [
		[201, 'queued'],
		[202, 'in_progress'],
		[501, 'failed'],
		[523, 'unknown'],
	]) {
		await expect(call(ctx, { ...table, callbackId: '102_1' })).resolves.toEqual(
			{ ok: true, status, state },
		);
	}
	expect(send).toHaveBeenCalledTimes(4);
});

it('reads the documented scalar async callback without executing returned text', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response("EWREST_id='101'; EWREST_EWCALLBACK_ID='102_1';"),
		);
	await expect(
		createAgiloftOperation('actions.run')(ctx, { ...row, name: 'ab_review' }),
	).resolves.toEqual({ id: '101', callbackId: '102_1' });
});

it('rejects reserved field overrides and incomplete replacement rules', async () => {
	await expect(
		createAgiloftOperation('records.create')(ctx, {
			...table,
			fields: { $KB: 'Other' },
		}),
	).rejects.toThrow('logical names');
	await expect(
		createAgiloftOperation('records.delete')(ctx, {
			...table,
			ids: [101, 102],
			deleteRule: 'REPLACE_WITH_ANOTHER',
			replacementIds: [103],
		}),
	).rejects.toThrow('one replacement ID per record');
});

it('keeps vendor diagnostics when a secret field and ordinary field are blank', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				success: false,
				error: 'invalid_data',
				message: 'Record rejected. Contact support@agiloft.com.',
			},
			{ status: 400 },
		),
	);
	await expect(
		createAgiloftOperation('records.update')(ctx, {
			...row,
			fields: { password: '', summary: '' },
		}),
	).rejects.toThrow('Record rejected. Contact support@agiloft.com.');
	const echoes: Echo[] = [];
	collectEcho({ password: '', summary: '' }, {}, 'fields', echoes);
	expect(echoes).toEqual([]);
	expect(scrubText('Keep this intact.', [{ text: '', exact: false }])).toBe(
		'Keep this intact.',
	);
});

it('masks credentials in knowledgebase-specific fields and webhook configurations', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				success: true,
				result: {
					id: 101,
					EWREST_password_0: 'fixture',
					audit: '{"api_key":"fixture","status":"active"}',
				},
			}),
		)
		.mockResolvedValueOnce(
			Response.json([
				{
					webhook_id: 101,
					webhook_key: 'fixture',
					state_key: 'fixture',
					webhook_url: 'https://example.com/?token=fixture',
				},
			]),
		);
	await expect(
		createAgiloftOperation('records.get')(ctx, row),
	).resolves.toEqual({
		success: true,
		result: { id: 101, audit: '{"status":"active"}' },
	});
	await expect(
		createAgiloftOperation('webhookSubscriptions.list')(ctx, {}),
	).resolves.toEqual([{ webhook_id: 101 }]);
});

it('exchanges form credentials, reauthenticates an expired token, and does not share the default connection', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'agiloft', 'default');
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ access_token: 'mock-default-first', expires_in: 900 }),
			)
			.mockResolvedValueOnce(
				Response.json(
					{ success: false, message: 'Token is expired' },
					{ status: 400 },
				),
			)
			.mockResolvedValueOnce(
				Response.json({ access_token: 'mock-default-new', expires_in: 900 }),
			)
			.mockResolvedValueOnce(Response.json({ success: true, result: [] }))
			.mockResolvedValueOnce(
				Response.json({ access_token: 'mock-default-saved', expires_in: 900 }),
			)
			.mockResolvedValueOnce(Response.json({ success: true, result: [] }))
			.mockResolvedValueOnce(
				Response.json({ access_token: 'mock-other-saved', expires_in: 900 }),
			)
			.mockResolvedValueOnce(Response.json({ success: true, result: [] }));
		const corsair = createCorsair({
			plugins: [
				agiloft({
					host,
					knowledgebase: kb,
					clientId: 'mock-default-client',
					clientSecret: 'mock-default-secret',
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const defaultTenant = corsair.withTenant('default').agiloft;
		const other = corsair.withTenant('other').agiloft;
		await defaultTenant.api.tables.list({});
		await expect(other.api.tables.list({})).rejects.toThrow();
		for (const [tenant, name] of [
			[defaultTenant, 'saved-default'],
			[other, 'second'],
		] as const) {
			await tenant.keys.issue_new_dek();
			await tenant.keys.set_client_id(`mock-${name}`);
			await tenant.keys.set_client_secret(`mock-${name}-secret`);
			await tenant.keys.set_host(`${name}.agiloft.com`);
			await tenant.keys.set_knowledgebase(`Fixture ${name}`);
			await tenant.api.tables.list({});
		}
		expect(send).toHaveBeenCalledTimes(8);
		expect(String(send.mock.calls[0]?.[0])).toBe(`${base}/ewws/otoken`);
		expect(
			Object.fromEntries(
				new URLSearchParams(String(send.mock.calls[0]?.[1]?.body)),
			),
		).toEqual({
			grant_type: 'client_credentials',
			client_id: 'mock-default-client',
			client_secret: 'mock-default-secret',
		});
		expect(
			new Headers(send.mock.calls[3]?.[1]?.headers).get('authorization'),
		).toBe('Bearer mock-default-new');
		expect(new URL(String(send.mock.calls[5]?.[0])).host).toBe(
			'saved-default.agiloft.com',
		);
		expect(
			new URL(String(send.mock.calls[7]?.[0])).searchParams.get('$KB'),
		).toBe('Fixture second');
	} finally {
		db.cleanup();
	}
});
