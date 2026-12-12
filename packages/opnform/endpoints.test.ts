import { createCorsair } from 'corsair/core';
import * as http from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { OPNFORM_API_BASE } from './client';
import { opnformEndpointsNested } from './endpoints/catalog';
import { opnformDefinitions, opnformOperations } from './endpoints/manifest';
import type { OpnFormContext } from './index';
import { opnform } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string.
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

const KEY = 'mock-opnform-key';

const signing = { '123': { secret: 'synthetic-hook-secret' } };

function ctx(): OpnFormContext {
	return {
		key: KEY,
		options: { webhookSigning: signing },
	} as unknown as OpnFormContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: OpnFormContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = opnformEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

// `unknown` because the schema is raw JSON Schema from the manifest.
function resolveSchema(schema: unknown): Record<string, unknown> {
	let current = schema as Record<string, unknown> | undefined;
	for (let i = 0; i < 10 && typeof current?.$ref === 'string'; i++) {
		current = opnformDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('public REST operations', () => {
	it.each(opnformOperations.map((o) => [o.id, o] as const))(
		'%s sends the documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			reply(
				operation.response === 'empty' ? 204 : 200,
				operation.response === 'empty'
					? undefined
					: output.type === 'array'
						? []
						: {},
			);
			const args = docs.apiExamples[id]?.args;
			if (!args) throw new Error(`Missing example for ${id}`);
			await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const call = captured(0);
			const path = operation.path.replace(/\{(\w+)\}/g, (_, name: string) =>
				encodeURIComponent(String(args[name])),
			);
			const url = new URL(call.url);
			expect(url.origin + url.pathname).toBe(OPNFORM_API_BASE + path);
			expect(call.method).toBe(operation.method);
			expect(call.headers.authorization).toBe(
				id === 'submissions.create' ? undefined : `Bearer ${KEY}`,
			);
		},
	);
});

it('lists form summaries with Laravel pagination and follows the next page', async () => {
	const response = {
		data: [
			{
				id: 99,
				slug: 'event-registration',
				title: 'Event Registration',
				visibility: 'public',
			},
		],
		links: {
			prev: null,
			next: 'https://api.opnform.com/open/workspaces/1/forms?page=2',
		},
		meta: { current_page: 1, last_page: 2, per_page: 1, total: 2 },
	};
	reply(200, response);
	const first = await opnformEndpointsNested.forms.listByWorkspace(ctx(), {
		workspaceId: 1,
		per_page: 1,
	});
	expect(first).toEqual(response);
	expect(captured(0).url).toBe(
		'https://api.opnform.com/open/workspaces/1/forms?per_page=1',
	);
	reply(200, {
		data: [{ id: 100, slug: 'contact-form' }],
		links: { next: null },
		meta: { current_page: 2 },
	});
	await expect(
		opnformEndpointsNested.forms.listByWorkspace(ctx(), {
			workspaceId: 1,
			page: 2,
			per_page: 1,
		}),
	).resolves.toMatchObject({ data: [{ id: 100 }], links: { next: null } });
	expect(captured(1).url).toBe(
		'https://api.opnform.com/open/workspaces/1/forms?page=2&per_page=1',
	);
});

it('submits answers under field IDs without sending a bearer credential', async () => {
	reply(200, {
		type: 'success',
		message: 'Form submission saved.',
		submission_id: '17',
		is_first_submission: true,
		redirect: false,
	});
	const result = await opnformEndpointsNested.submissions.create(ctx(), {
		slug: 'event-registration',
		answers: { field_name: 'Alice' },
		completion_time: 12,
	});
	expect(captured(0)).toMatchObject({
		method: 'POST',
		url: 'https://api.opnform.com/forms/event-registration/answer',
	});
	expect(captured(0).headers.authorization).toBeUndefined();
	expect(JSON.parse(String(captured(0).body))).toEqual({
		field_name: 'Alice',
		completion_time: 12,
	});
	expect(result).toMatchObject({
		submission_id: '17',
		is_first_submission: true,
	});
});

it('updates answers in the provider’s flat request body', async () => {
	reply(200, {
		message: 'Record successfully updated.',
		data: {
			submission_id: 17,
			form_id: 99,
			data: { field_name: 'Alice' },
		},
	});
	const result = await opnformEndpointsNested.submissions.update(ctx(), {
		id: 99,
		submission_id: 17,
		answers: { field_name: 'Alice' },
		completion_time: 125,
	});
	expect(captured(0)).toMatchObject({
		method: 'PUT',
		url: 'https://api.opnform.com/open/forms/99/submissions/17',
	});
	expect(JSON.parse(String(captured(0).body))).toEqual({
		field_name: 'Alice',
		completion_time: 125,
	});
	expect(result).toMatchObject({
		message: 'Record successfully updated.',
		data: { form_id: 99 },
	});
});

it('deletes a submission by ID', async () => {
	reply(200, { message: 'Record successfully removed.' });
	await expect(
		opnformEndpointsNested.submissions.delete(ctx(), {
			id: 99,
			submission_id: 17,
		}),
	).resolves.toEqual({ message: 'Record successfully removed.' });
	expect(captured(0)).toMatchObject({
		method: 'DELETE',
		url: 'https://api.opnform.com/open/forms/99/submissions/17',
		body: undefined,
	});
});

it('supplies the stored signing settings when registering a webhook', async () => {
	reply(200, {
		message: 'Form Integration was created.',
		form_integration: {
			id: 456,
			form_id: 123,
			integration_id: 'webhook',
			status: 'active',
			data: {
				webhook_secret: signing['123'].secret,
				webhook_url: 'https://example.com/opnform-hook',
				webhook_headers: { 'X-API-Key': 'synthetic-header-credential' },
			},
		},
	});
	const result = await opnformEndpointsNested.integrations.createWebhook(
		ctx(),
		{
			form: 123,
			integration_id: 'webhook',
			status: 'active',
			data: { webhook_url: 'https://example.com/opnform-hook' },
		},
	);
	expect(captured(0)).toMatchObject({
		method: 'POST',
		url: 'https://api.opnform.com/open/forms/123/integrations',
	});
	expect(JSON.parse(String(captured(0).body))).toEqual({
		integration_id: 'webhook',
		status: 'active',
		data: {
			webhook_url: 'https://example.com/opnform-hook',
			webhook_secret: signing['123'].secret,
		},
	});
	expect(result).toMatchObject({ form_integration: { id: 456, data: {} } });
	expect(JSON.stringify(result)).not.toContain(signing['123'].secret);
});

it('keeps the Laravel validation message when empty sensitive and ordinary fields are sent', async () => {
	reply(422, {
		message: 'Validation failed.',
		errors: { title: ['The title field is required.'] },
	});
	await expect(
		opnformEndpointsNested.submissions.update(ctx(), {
			id: 99,
			submission_id: 17,
			answers: { password: '', Notes: '' },
		}),
	).rejects.toMatchObject({
		status: 422,
		message:
			'OpnForm 422: Validation failed. title: The title field is required.',
	});
});

it('masks signed CSV cell links and keeps the remaining exported values', async () => {
	reply(
		200,
		'Name,Attachment,Status\nAlice,https://api.opnform.com/file?expires=123&signature=signed-key,Approved\nBob,"https://api.opnform.com/doc,a?signature=private",Pending\n',
		'text/csv; charset=UTF-8',
	);
	await expect(
		opnformEndpointsNested.submissions.export(ctx(), {
			id: 99,
			columns: { created_at: true },
			format: 'csv',
		}),
	).resolves.toMatchObject({
		file: {
			text: 'Name,Attachment,Status\nAlice,[REDACTED],Approved\nBob,"[REDACTED]",Pending\n',
			contentType: 'text/csv',
		},
	});
	expect(captured(0)).toMatchObject({
		method: 'POST',
		url: 'https://api.opnform.com/open/forms/99/submissions/export',
	});
	expect(JSON.parse(String(captured(0).body))).toEqual({
		columns: { created_at: true },
		format: 'csv',
	});
});

it('returns the export job ID and never exposes the signed file URL', async () => {
	const job = '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d';
	reply(200, {
		message:
			'Export started. Large export will be processed in the background.',
		is_async: true,
		job_id: job,
	});
	await expect(
		opnformEndpointsNested.submissions.export(ctx(), {
			id: 99,
			columns: { created_at: true },
		}),
	).resolves.toMatchObject({ job_id: job, is_async: true });
	reply(200, {
		job_id: job,
		status: 'completed',
		file_url: 'https://api.opnform.com/file?signature=private',
	});
	await expect(
		opnformEndpointsNested.submissions.getExport(ctx(), {
			id: 99,
			job_id: job,
		}),
	).resolves.toEqual({ job_id: job, status: 'completed' });
	expect(captured(1).url).toBe(
		`https://api.opnform.com/open/forms/99/submissions/export/status/${job}`,
	);
});

it('selects each stored connection field independently, using options for empty default fields', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'opnform', 'default');
		const corsair = createCorsair({
			plugins: [opnform({ key: KEY, apiOrigin: 'https://forms.acme.test' })],
			database: db.db,
			kek: Buffer.alloc(32, 16).toString('base64'),
		});
		const keys = corsair.opnform.keys;
		reply(200, []);
		await corsair.opnform.api.workspaces.list({});
		await keys.issue_new_dek();
		await keys.set_api_key('stored-test-access');
		reply(200, []);
		await corsair.opnform.api.workspaces.list({});
		await keys.set_api_origin('https://forms.globex.test');
		reply(200, []);
		await corsair.opnform.api.workspaces.list({});
		expect(calls.map((call) => [call.url, call.headers.authorization])).toEqual(
			[
				['https://forms.acme.test/open/workspaces', `Bearer ${KEY}`],
				[
					'https://forms.acme.test/open/workspaces',
					'Bearer stored-test-access',
				],
				[
					'https://forms.globex.test/open/workspaces',
					'Bearer stored-test-access',
				],
			],
		);
	} finally {
		db.cleanup();
	}
});

it('downloads a finished CSV without returning its signed URL', async () => {
	const job = '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d';
	const url = 'https://api.opnform.com/file?signature=opaque-link';
	const download = jest
		.spyOn(http, 'downloadPublicFile')
		.mockResolvedValueOnce({
			bytes: new TextEncoder().encode('Status\nCompleted\n'),
			contentType: 'text/csv',
			url,
			filename: 'submission-data.csv',
		});
	reply(200, { job_id: job, status: 'completed', file_url: url });
	await expect(
		opnformEndpointsNested.submissions.getExport(ctx(), {
			id: 99,
			job_id: job,
			download: true,
		}),
	).resolves.toEqual({
		job_id: job,
		status: 'completed',
		file: {
			text: 'Status\nCompleted\n',
			contentType: 'text/csv',
			byteLength: 17,
			filename: 'submission-data.csv',
		},
	});
	expect(download).toHaveBeenCalledWith(url, { maxBytes: 25 * 1024 * 1024 });
	expect(captured(0).url).toBe(
		`https://api.opnform.com/open/forms/99/submissions/export/status/${job}`,
	);
});

it('returns a bounded rate-limit error with the provider retry delay', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				message: 'Too Many Attempts.',
			},
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	await expect(
		opnformEndpointsNested.workspaces.list(ctx(), {}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 90000,
		message: 'OpnForm 429: Too Many Attempts.',
	});
});

it('retrieves a submitted file using the provider-signed link internally', async () => {
	const link =
		'https://api.opnform.com/open/forms/99/submissions/file/YXR0YWNobWVudC50eHQ?expires=1800000000&signature=opaque';
	const attachment = '{ "token": "customer-value", "id": 9007199254740993 }';
	const download = jest
		.spyOn(http, 'downloadPublicFile')
		.mockResolvedValueOnce({
			bytes: new TextEncoder().encode(attachment),
			contentType: 'text/plain',
			filename: 'attachment.txt',
			url: link,
		});
	reply(200, {
		id: 17,
		form_id: 99,
		data: {
			field_attachment: [{ file_url: link, file_name: 'attachment.txt' }],
		},
	});
	await expect(
		opnformEndpointsNested.submissions.get(ctx(), {
			id: 99,
			submission_id: 17,
			attachment_field: 'field_attachment',
		}),
	).resolves.toMatchObject({
		id: 17,
		data: { field_attachment: [{ file_name: 'attachment.txt' }] },
		file: { text: attachment, filename: 'attachment.txt' },
	});
	expect(download).toHaveBeenCalledWith(link, { maxBytes: 25 * 1024 * 1024 });
	expect(captured(0).url).toBe(
		'https://api.opnform.com/open/forms/99/submissions/17',
	);
});

it('requires both retention fields when disabling purging', async () => {
	const args = docs.apiExamples['forms.update']?.args ?? {};
	await expect(
		endpointFor('forms.update')(ctx(), {
			...args,
			submission_retention_value: null,
		}),
	).rejects.toThrow(
		'Set both submission_retention_value and submission_retention_unit',
	);
	expect(calls).toHaveLength(0);
});

it('updates a Make integration without switching its payload type', async () => {
	reply(200, { id: 4, integration_id: 'make' });
	await endpointFor('integrations.updateWebhook')(ctx(), {
		form: 123,
		integrationid: 4,
		integration_id: 'make',
		status: 'active',
		data: { webhook_url: 'https://receiver.example.test/submissions' },
	});
	expect(JSON.parse(String(calls[0]?.body))).toMatchObject({
		integration_id: 'make',
	});
});
