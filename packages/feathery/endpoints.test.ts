import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { FEATHERY_API_BASE } from './client';
import { featheryEndpointsNested } from './endpoints/catalog';
import { featheryDefinitions, featheryOperations } from './endpoints/manifest';
import type { FeatheryContext } from './index';
import { feathery } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string or a FormData.
	body: unknown;
};

let calls: Captured[] = [];

function captured(index: number): Captured {
	const call = calls[index];
	if (!call) throw new Error('Expected a request to have been sent');
	return call;
}

function reply(
	status: number,
	// `unknown` because each case answers its own JSON body.
	body: unknown,
	contentType = 'application/json',
) {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
			const headers: Record<string, string> = {};
			new Headers(init?.headers).forEach((value, key) => {
				headers[key] = value;
			});
			calls.push({
				url: String(input),
				method: init?.method ?? 'GET',
				headers,
				body: init?.body,
			});
			const payload =
				body instanceof Uint8Array
					? body
					: body === undefined
						? null
						: typeof body === 'string' && contentType !== 'application/json'
							? body
							: JSON.stringify(body);
			return new Response(payload, {
				status,
				headers: body === undefined ? {} : { 'content-type': contentType },
			});
		});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'synthetic-feathery-key';

function ctx(): FeatheryContext {
	return { key: `Token ${KEY}`, options: {} } as unknown as FeatheryContext;
}
// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: FeatheryContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = featheryEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

it('sends each documented hidden field filter as a separate query parameter', async () => {
	reply(200, {});
	await featheryEndpointsNested.workspaces.listSubmissionReport(ctx(), {
		hidden_field_id: ['project', 'status'],
	});
	expect(
		new URL(captured(0).url).searchParams.getAll('hidden_field_id'),
	).toEqual(['project', 'status']);
});

it('preserves multiline logic source when creating a form', async () => {
	const code = 'const complete = true;\nreturn complete;';
	reply(201, {});
	await endpointFor('forms.create')(ctx(), {
		...docs.apiExamples['forms.create']?.args,
		logic_rules: [{ name: 'Complete', code, trigger_event: 'load' }],
	});
	expect(JSON.parse(String(captured(0).body))).toMatchObject({
		logic_rules: [{ name: 'Complete', code, trigger_event: 'load' }],
	});
});

// `unknown` because the schema is raw JSON Schema from the manifest.
function resolveSchema(schema: unknown): Record<string, unknown> {
	let current = schema as Record<string, unknown> | undefined;
	for (let i = 0; i < 10 && typeof current?.$ref === 'string'; i++) {
		current = featheryDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('Feathery wire routes', () => {
	it.each(
		featheryOperations.map((operation) => [operation.id, operation] as const),
	)('%s sends its documented method, route and key', async (id, operation) => {
		const args = docs.apiExamples[id]?.args;
		if (!args) throw new Error(`Missing example for ${id}`);
		const output = resolveSchema(operation.output);
		reply(200, output.type === 'array' ? [] : {});
		await endpointFor(id)(ctx(), args);
		expect(calls).toHaveLength(1);
		const sent = captured(0);
		const url = new URL(sent.url);
		const path = operation.path.replace(/\{(\w+)\}/g, (_, name: string) =>
			encodeURIComponent(String(args[name])),
		);
		expect(url.origin + url.pathname).toBe(FEATHERY_API_BASE + path);
		expect(sent.method).toBe(operation.method);
		expect(sent.headers.authorization).toBe(`Token ${KEY}`);
	});
});

it('invites accounts with the vendor’s bare array request', async () => {
	reply(200, {
		team: 'my-team-name',
		accounts: [{ role: 'viewer', email: 'new@invite.com' }],
	});
	await expect(
		featheryEndpointsNested.accounts.invite(ctx(), {
			items: [{ email: 'new@invite.com', role: 'viewer' }],
		}),
	).resolves.toMatchObject({ team: 'my-team-name' });
	const sent = captured(0);
	expect(sent).toMatchObject({
		method: 'POST',
		url: 'https://api.feathery.io/api/account/invite/',
	});
	expect(JSON.parse(String(sent.body))).toEqual([
		{ email: 'new@invite.com', role: 'viewer' },
	]);
});

it('copies the provider-required confirmation into a form delete', async () => {
	reply(204, undefined);
	await expect(
		featheryEndpointsNested.forms.delete(ctx(), {
			form_id: 'aSdsa5',
			confirm_delete: true,
		}),
	).resolves.toEqual({ ok: true, status: 204 });
	const sent = captured(0);
	expect(sent).toMatchObject({
		method: 'DELETE',
		url: 'https://api.feathery.io/api/form/aSdsa5/',
	});
	expect(JSON.parse(String(sent.body))).toEqual({ confirm_delete: true });
});

it('sends page and JSON search parameters to the submission list', async () => {
	reply(200, {
		count: 2,
		current_page: 1,
		total_pages: 2,
		previous: null,
		next: 'https://api.feathery.io/api/form/submission/?form_id=aSdsa5&page=2',
		results: [
			{
				user_id: 'alice_smith_submission',
				values: [{ id: 'TestField', value: 'Taylor' }],
			},
		],
	});
	await expect(
		featheryEndpointsNested.submissions.list(ctx(), {
			form_id: 'aSdsa5',
			page_size: 1,
		}),
	).resolves.toMatchObject({ current_page: 1, total_pages: 2 });
	expect(captured(0).url).toBe(
		'https://api.feathery.io/api/form/submission/?form_id=aSdsa5&page_size=1',
	);
	reply(200, {
		count: 2,
		current_page: 2,
		total_pages: 2,
		next: null,
		results: [],
	});
	await expect(
		featheryEndpointsNested.submissions.list(ctx(), {
			form_id: 'aSdsa5',
			page_size: 1,
			page: 2,
			field_search: { field_id: 'TestField', value: 'Taylor' },
		}),
	).resolves.toMatchObject({ current_page: 2, next: null });
	const url = new URL(captured(1).url);
	expect(Object.fromEntries(url.searchParams)).toEqual({
		form_id: 'aSdsa5',
		page_size: '1',
		page: '2',
		field_search: '{"field_id":"TestField","value":"Taylor"}',
	});
});

it('sends a multipart document with JSON metadata', async () => {
	reply(200, [
		{
			id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
			name: 'contract-template',
			type: 'pdf',
			tags: ['legal', 'sales'],
		},
	]);
	await expect(
		featheryEndpointsNested.documents.uploadMany(ctx(), {
			files: [
				{
					filename: 'contract-template.pdf',
					base64: 'JVBERi0xLjcK',
					contentType: 'application/pdf',
				},
			],
			metadata: {
				'contract-template.pdf': {
					name: 'contract-template',
					tags: ['legal', 'sales'],
					type: 'pdf',
				},
			},
		}),
	).resolves.toMatchObject([{ name: 'contract-template', type: 'pdf' }]);
	const sent = captured(0);
	expect(sent).toMatchObject({
		method: 'POST',
		url: 'https://api.feathery.io/api/document/template/',
	});
	expect(sent.body).toBeInstanceOf(FormData);
	const form = sent.body as FormData;
	const file = form.get('files') as File;
	expect(file.name).toBe('contract-template.pdf');
	expect(await file.text()).toBe('%PDF-1.7\n');
	expect(JSON.parse(String(form.get('metadata')))).toEqual({
		'contract-template.pdf': {
			name: 'contract-template',
			tags: ['legal', 'sales'],
			type: 'pdf',
		},
	});
});

it('keeps the documented Data Hub code and reason when empty credential and ordinary cells are sent', async () => {
	reply(400, [
		{
			message:
				'Filter the list to 10,000 records or fewer to sort by a linked record.',
			code: 'linked_sort_needs_narrowing',
		},
	]);
	await expect(
		featheryEndpointsNested.dataHubEntries.act(ctx(), {
			hub_id: 'c3d4e5f6-a7b8-9012-cdef-345678901234',
			operation: 'create',
			data: { 'API Key': '', comment: '' },
		}),
	).rejects.toMatchObject({
		status: 400,
		message:
			'Feathery 400: Filter the list to 10,000 records or fewer to sort by a linked record. linked_sort_needs_narrowing',
	});
});

it('rejects bulk mutations with no target before issuing a request', async () => {
	await expect(
		featheryEndpointsNested.dataHubEntries.act(ctx(), {
			hub_id: 'c3d4e5f6-a7b8-9012-cdef-345678901234',
			operation: 'delete',
		}),
	).rejects.toThrow('Provide an entry_id or at least one condition');
	expect(calls).toHaveLength(0);
});

it('rejects attaching the form credential to a different test callback', async () => {
	const context = {
		...ctx(),
		tenantId: 'default',
		options: {
			webhookSecrets: { aSdsa5: 'test-only-static-secret' },
			webhookDestinations: {
				aSdsa5: ['https://receiver.example.test/contract'],
			},
		},
	} as FeatheryContext;
	await expect(
		featheryEndpointsNested.forms.update(context, {
			form_id: 'aSdsa5',
			integrations: [
				{
					type: 'webhook',
					metadata: {
						webhook: 'https://receiver.example.test/contract',
						test_webhook: 'https://other.example.test/contract',
					},
				},
			],
		}),
	).rejects.toThrow('Configure the production and test webhook destinations');
	expect(calls).toHaveLength(0);
});

it('puts hidden field drafts in a raw array and repeats document tag filters', async () => {
	reply(200, []);
	const items = [
		{ id: 'field-1', type: 'text_value' as const, server_side: true },
	];
	await featheryEndpointsNested.hiddenFields.create(ctx(), { items });
	expect(JSON.parse(String(captured(0).body))).toEqual(items);
	reply(200, []);
	await featheryEndpointsNested.documents.list(ctx(), {
		tags: ['legal;;policy', 'internal'],
	});
	expect(new URL(captured(1).url).searchParams.getAll('tags')).toEqual([
		'legal;;policy',
		'internal',
	]);
});

it('makes the configured form callback secret part of the vendor’s supported custom headers', async () => {
	const context = {
		...ctx(),
		tenantId: 'default',
		options: {
			webhookSecrets: { aSdsa5: 'test-only-static-secret' },
			webhookDestinations: { aSdsa5: ['https://production.com'] },
		},
	} as FeatheryContext;
	reply(200, { enabled: true, form_name: 'New Name' });
	await expect(
		featheryEndpointsNested.forms.update(context, {
			form_id: 'aSdsa5',
			integrations: [
				{
					type: 'webhook',
					active: true,
					metadata: {
						webhook: 'https://production.com',
						trigger: 'form_completion',
					},
				},
			],
		}),
	).resolves.toMatchObject({ enabled: true });
	expect(JSON.parse(String(captured(0).body))).toEqual({
		integrations: [
			{
				type: 'webhook',
				active: true,
				metadata: {
					webhook: 'https://production.com',
					trigger: 'form_completion',
					headers: [
						{
							key: 'x-corsair-feathery-secret',
							value: 'test-only-static-secret',
						},
					],
				},
			},
		],
	});
});

it('selects stored credentials and region independently, with defaults filling empty settings', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'feathery', 'default');
		const corsair = createCorsair({
			plugins: [feathery({ key: KEY, region: 'eu' })],
			database: db.db,
			kek: Buffer.alloc(32, 21).toString('base64'),
		});
		const keys = corsair.feathery.keys;
		reply(200, []);
		await corsair.feathery.api.forms.list({});
		await keys.issue_new_dek();
		await keys.set_api_key('stored-test-key');
		reply(200, []);
		await corsair.feathery.api.forms.list({});
		await keys.set_region('ca');
		reply(200, []);
		await corsair.feathery.api.forms.list({});
		expect(
			calls.map(({ url, headers }) => [url, headers.authorization]),
		).toEqual([
			['https://api-eu.feathery.io/api/form/', `Token ${KEY}`],
			['https://api-eu.feathery.io/api/form/', 'Token stored-test-key'],
			['https://api-ca.feathery.io/api/form/', 'Token stored-test-key'],
		]);
	} finally {
		db.cleanup();
	}
});

it('does not apply configured credentials to a different tenant', async () => {
	const corsair = createCorsair({
		plugins: [feathery({ key: KEY })],
		multiTenancy: true,
	});
	await expect(
		corsair.withTenant('other').feathery.api.forms.list({}),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(calls).toHaveLength(0);
});

it('renews expired client credentials after a write gets a 401', async () => {
	const corsair = createCorsair({
		plugins: [
			feathery({
				credentialKind: 'client_credentials',
				clientId: 'mock-oauth-client',
				clientSecret: 'mock-oauth-secret',
				region: 'au',
			}),
		],
	});
	reply(200, {
		access_token: 'first-token',
		expires_in: 3600,
		token_type: 'Bearer',
	});
	reply(401, { detail: 'Invalid token.' });
	reply(200, {
		access_token: 'second-token',
		expires_in: 3600,
		token_type: 'Bearer',
	});
	reply(200, { id: 'aSdsa5', name: 'Copied Form', active: false });
	const args = { form_name: 'Copied Form', copy_form_id: 'AAAAAA' };
	await expect(corsair.feathery.api.forms.copy(args)).rejects.toMatchObject({
		status: 401,
	});
	await expect(corsair.feathery.api.forms.copy(args)).resolves.toMatchObject({
		id: 'aSdsa5',
	});
	expect(
		calls.map(({ method, url, headers }) => [
			method,
			url,
			headers.authorization,
		]),
	).toEqual([
		[
			'POST',
			'https://api-au.feathery.io/oauth/token',
			`Basic ${Buffer.from('mock-oauth-client:mock-oauth-secret').toString('base64')}`,
		],
		['POST', 'https://api-au.feathery.io/api/form/copy/', 'Bearer first-token'],
		[
			'POST',
			'https://api-au.feathery.io/oauth/token',
			`Basic ${Buffer.from('mock-oauth-client:mock-oauth-secret').toString('base64')}`,
		],
		[
			'POST',
			'https://api-au.feathery.io/api/form/copy/',
			'Bearer second-token',
		],
	]);
	expect(captured(0).body).toBe('grant_type=client_credentials');
});
