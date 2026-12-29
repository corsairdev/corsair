import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { NinoxContext, NinoxPluginOptions } from '../index';
import { ninox } from '../index';
import {
	ninoxGeneratedEndpointMeta,
	ninoxGeneratedEndpointsNested,
} from './generated/catalog';
import type { NinoxOperation, OpenApiSchema } from './manifest';
import { definition, ninoxOperation, ninoxOperationIds } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';
import { encodeNinoxPathValue, issueLocation } from './operations';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));
const logEvent = jest.fn();
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	// unknown[]: the call is passed through to a jest.fn() as it came, so the
	// test can assert on it; the real signature lives in corsair/core.
	logEventFromContext: (...args: unknown[]) => logEvent(...args),
}));
const transport = jest.mocked(request);
const plugin = ninox();
// Each operation has its own input and output types; the table-driven cases call them all through one loose signature.
type Call = (ctx: NinoxContext, input: unknown) => Promise<unknown>;
const api = plugin.endpoints as unknown as Record<string, Record<string, Call>>;

const API_KEY = 'ninox-workspace-key';
const SAVED = 'savedworkspc';

function context(
	options: NinoxPluginOptions = {},
	saved: string | null = SAVED,
): NinoxContext {
	// Only what the generated operations read: the key, the options and the
	// saved workspace id. They keep no local rows.
	return {
		key: API_KEY,
		options,
		keys: { get_workspace_id: async () => saved },
		db: {},
	} as unknown as NinoxContext;
}

const call = (id: string, input: unknown, ctx = context()) => {
	const [group, name] = id.split('.') as [string, string];
	return api[group]![name]!(ctx, input);
};

const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
beforeEach(() => {
	transport.mockReset();
	transport.mockResolvedValue({ data: {} });
	warn.mockClear();
	logEvent.mockClear();
});

function lastRequest(): { config: OpenAPIConfig; options: ApiRequestOptions } {
	const [config, options] = transport.mock.calls.at(-1)!;
	return { config, options };
}

/** A value that fits a schema, built from what it requires. */
function sample(schema: OpenApiSchema, key = 'value'): unknown {
	if (schema.$ref) return sample(definition(schema.$ref), key);
	if (schema.enum?.length) return schema.enum[0];
	if (schema.const !== undefined) return schema.const;
	const choice = schema.oneOf ?? schema.anyOf;
	if (choice && !schema.properties) return sample(choice[0]!, key);
	if (schema.allOf && !schema.properties)
		return Object.assign(
			{},
			...schema.allOf.map((part) => sample(part, key) as object),
		);
	if (schema.type === 'integer' || schema.type === 'number')
		return schema.minimum ?? 1;
	if (schema.type === 'boolean') return true;
	if (schema.type === 'array') {
		const count = Math.max(1, schema.minItems ?? 1);
		return Array.from({ length: count }, (_, i) =>
			sample(schema.items ?? {}, `${key}${i}`),
		);
	}
	if (schema.type === 'object' || schema.properties) {
		const required = new Set(schema.required ?? []);
		for (const option of schema.anyOf ?? []) {
			for (const field of option.required ?? []) required.add(field);
			break;
		}
		return Object.fromEntries(
			[...required].map((field) => [
				field,
				sample(schema.properties?.[field] ?? { type: 'string' }, field),
			]),
		);
	}
	// Ninox ids are twelve lowercase letters or digits; names are snake_case.
	if (schema.pattern === '^[a-z0-9]+$') return 'abcdefghijkl';
	if (schema.pattern === '^[a-z0-9_]+$') return `${key.toLowerCase()}_1`;
	if (schema.pattern?.includes('T(?:')) return '2026-12-17T00:00:00Z';
	if (key.toLowerCase().includes('url')) return 'https://example.com/hook';
	if (key === 'since' || key === 'asOf' || key.endsWith('At'))
		return '2026-12-17T00:00:00.000Z';
	return `${key}-1`;
}

const MULTIPART = [
	'files.uploadToRecord',
	'records.importCsv',
	'reports.uploadTemplate',
];
const NON_JSON_ANSWERS = [
	'reports.downloadTemplate',
	'views.exportXlsx',
	'webhooks.delete',
];
const generatedIds = Object.keys(ninoxGeneratedEndpointMeta).sort();

describe('generated catalog', () => {
	it('covers every generated operation exactly once, beside the hand-written ones', () => {
		expect(generatedIds).toHaveLength(70);
		expect([...ninoxOperationIds].sort()).toEqual(generatedIds);
		const nested = Object.entries(ninoxGeneratedEndpointsNested).flatMap(
			([group, ops]) => Object.keys(ops).map((op) => `${group}.${op}`),
		);
		expect(nested.sort()).toEqual(generatedIds);
		// The 19 hand-written operations keep their names next to these.
		expect(Object.keys(plugin.endpointMeta ?? {})).toHaveLength(89);
		expect(Object.keys(plugin.endpointSchemas ?? {})).toHaveLength(89);
		expect(plugin.endpoints?.fields.create).toBeDefined();
		expect(plugin.endpoints?.fields.update).toBeDefined();
		expect(plugin.endpoints?.tables.update).toBeDefined();
		expect(plugin.endpoints?.records.importCsv).toBeDefined();
		expect(plugin.endpoints?.scripts.execute).toBeDefined();
		expect(plugin.endpoints?.scripts.executeAsync).toBeDefined();
	});

	it('marks reads, writes and deletes by what they do', () => {
		const meta = plugin.endpointMeta as Record<
			string,
			{ riskLevel: string; irreversible?: boolean }
		>;
		for (const id of generatedIds) {
			const { method } = ninoxOperation(id);
			if (method === 'GET')
				expect([id, meta[id]?.riskLevel]).toEqual([id, 'read']);
			if (method === 'DELETE')
				expect([id, meta[id]?.riskLevel]).toEqual([id, 'destructive']);
		}
		// POSTs that only render, export or check.
		for (const id of [
			'reports.print',
			'views.exportXlsx',
			'modules.draftDefinition',
			'functions.validate',
			'layout.validatePage',
		])
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'read']);
		// A schema batch can delete apps, tables and fields; a script can change anything.
		expect(meta['schema.applyBatch']?.riskLevel).toBe('destructive');
		// Widget code runs later in every viewer's browser, like a script.
		expect(meta['widgets.create']?.riskLevel).toBe('destructive');
		expect(meta['widgets.update']?.riskLevel).toBe('destructive');
		// An outgoing webhook sends record data out on every later event.
		expect(meta['webhooks.create']?.riskLevel).toBe('destructive');
		// Undoing a batch can remove what it created, rows included.
		expect(meta['schema.undo']?.riskLevel).toBe('destructive');
		expect(meta['scripts.executeAsync']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
		for (const id of [
			'fields.update',
			'fields.updateBatch',
			'tables.update',
			'settings.applyBatch',
			'layout.applyBatch',
			'reports.update',
		])
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'write']);
	});

	it('resolves every schema reference and builds every input and output schema', () => {
		const missing: string[] = [];
		const walk = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(walk);
			if (!value || typeof value !== 'object') return;
			const ref = (value as OpenApiSchema).$ref;
			if (ref && ref !== 'FileOutput') {
				try {
					definition(ref);
				} catch {
					missing.push(ref);
				}
			}
			Object.values(value).forEach(walk);
		};
		for (const id of ninoxOperationIds) {
			const operation: NinoxOperation = ninoxOperation(id);
			walk(operation.input);
			walk(operation.output);
			expect(operation.path.startsWith('/workspace/{workspaceId}')).toBe(true);
			for (const [field, location] of operation.fields) {
				expect(operation.input.properties).toHaveProperty(field);
				if (location === 'path') expect(operation.path).toContain(`{${field}}`);
			}
			// The workspace is never required: the saved one fills in.
			expect(operation.input.required ?? []).not.toContain('workspaceId');
			expect(inputSchema(id)).toBeDefined();
			expect(outputSchema(id)).toBeDefined();
		}
		expect(missing).toEqual([]);
	});
});

describe('generated requests', () => {
	const jsonIds = generatedIds.filter(
		(id) => !MULTIPART.includes(id) && !NON_JSON_ANSWERS.includes(id),
	);
	it.each(jsonIds)(
		'%s sends its route with each field where Ninox reads it',
		async (id) => {
			const operation = ninoxOperation(id);
			const input = sample(operation.input) as Record<string, unknown>;
			expect(inputSchema(id).safeParse(input).success).toBe(true);
			await call(id, input);
			const { config, options } = lastRequest();
			expect(config.BASE).toBe('https://go.ninox.com/api/v1');
			expect(config.HEADERS).toMatchObject({
				Authorization: `Bearer ${API_KEY}`,
			});
			expect(options.method).toBe(operation.method);
			let url = operation.path.replace('{workspaceId}', SAVED);
			const query: Record<string, unknown> = {};
			const body: Record<string, unknown> = {};
			let root: unknown;
			for (const [field, location, wire] of operation.fields) {
				const value = input[field];
				if (value === undefined) continue;
				if (location === 'path')
					url = url.replace(`{${wire}}`, encodeURIComponent(String(value)));
				if (location === 'query') query[wire] = value;
				if (location === 'body') body[wire] = value;
				if (location === 'root') root = value;
			}
			expect(options.url).toBe(url);
			expect(options.url).not.toMatch(/[{}]/);
			expect(options.query).toEqual(query);
			if (operation.request === 'json') {
				expect(options.body).toEqual(root ?? body);
				expect(options.mediaType).toBe('application/json');
			} else {
				expect(options.body).toBeUndefined();
			}
			expect(options.formData).toBeUndefined();
			expect(options.responseType).toBeUndefined();
		},
	);

	it('takes the workspace from the input, then the option, then the saved id', async () => {
		await call(
			'roles.list',
			{ workspaceId: 'frominput123' },
			context({ workspaceId: 'fromoption12' }),
		);
		expect(lastRequest().options.url).toBe('/workspace/frominput123/roles');
		await call('roles.list', {}, context({ workspaceId: 'fromoption12' }));
		expect(lastRequest().options.url).toBe('/workspace/fromoption12/roles');
		await call('roles.list', {});
		expect(lastRequest().options.url).toBe(`/workspace/${SAVED}/roles`);
	});

	it('refuses to send without a workspace, or with one that is not a workspace id', async () => {
		await expect(call('roles.list', {}, context({}, null))).rejects.toThrow(
			/Ninox needs a workspace id/,
		);
		await expect(
			call('roles.list', { workspaceId: 'go.ninox.com/x' }),
		).rejects.toThrow(/Invalid Ninox request for roles\.list: workspaceId/);
		expect(transport).not.toHaveBeenCalled();
	});

	it('changes an existing field: option order, labels and its trigger', async () => {
		// The master-data dropdown case: reorder and relabel a choice field's
		// options (ids kept) and set the onUpdate trigger that syncs a reference.
		const change = {
			moduleName: 'tpl_absence',
			tableName: 'leave_requests',
			fieldName: 'status',
			labels: { '': 'Status' },
			options: [
				{ id: '2', label: 'Approved', order: 0 },
				{ id: '1', label: 'Pending', order: 1 },
			],
			onUpdate:
				'this.status_ref := first(select Statuses where code = this.status)',
		};
		await call('fields.update', change);
		const { options } = lastRequest();
		expect(options.method).toBe('PATCH');
		expect(options.url).toBe(
			`/workspace/${SAVED}/modules/tpl_absence/tables/leave_requests/fields/status`,
		);
		expect(options.body).toEqual({
			labels: change.labels,
			options: change.options,
			onUpdate: change.onUpdate,
		});
	});

	it('sets table triggers through tables.update', async () => {
		await call('tables.update', {
			moduleName: 'crm',
			tableName: 'contacts',
			onCreate: 'this.created_by := userName()',
			onUpdate: 'this.touched := now()',
		});
		const { options } = lastRequest();
		expect(options.method).toBe('PATCH');
		expect(options.url).toBe(`/workspace/${SAVED}/modules/crm/tables/contacts`);
		expect(options.body).toEqual({
			onCreate: 'this.created_by := userName()',
			onUpdate: 'this.touched := now()',
		});
	});

	it('sends a field batch as the bare array Ninox takes', async () => {
		const fields = [
			{ fieldName: 'status', labels: { '': 'Status' } },
			{ fieldName: 'owner', required: true },
		];
		await call('fields.updateBatch', {
			moduleName: 'crm',
			tableName: 'contacts',
			fields,
		});
		const { options } = lastRequest();
		expect(options.method).toBe('PATCH');
		expect(options.url).toBe(
			`/workspace/${SAVED}/modules/crm/tables/contacts/fields/batch`,
		);
		expect(options.body).toEqual(fields);
	});

	it('uploads a CSV import as multipart, its options as text', async () => {
		await call('records.importCsv', {
			moduleName: 'crm',
			tableName: 'contacts',
			file: {
				base64: Buffer.from('name\nAna\n').toString('base64'),
				filename: 'contacts.csv',
				contentType: 'text/csv',
			},
			hasHeader: true,
		});
		const { options } = lastRequest();
		expect(options.method).toBe('POST');
		expect(options.url).toBe(
			`/workspace/${SAVED}/modules/crm/tables/contacts/records/import/csv`,
		);
		expect(options.body).toBeUndefined();
		expect(options.formData?.hasHeader).toBe('true');
		expect(options.formData?.file).toBeInstanceOf(Blob);
		expect(await (options.formData?.file as Blob).text()).toBe('name\nAna\n');
	});

	it('uploads a file to a record as multipart', async () => {
		transport.mockResolvedValueOnce({ data: { name: 'scan.pdf', size: 4 } });
		const result = await call('files.uploadToRecord', {
			moduleName: 'crm',
			tableName: 'contacts',
			recordId: 7,
			file: {
				base64: Buffer.from('%PDF').toString('base64'),
				filename: 'scan.pdf',
				contentType: 'application/pdf',
			},
		});
		const { options } = lastRequest();
		expect(options.method).toBe('POST');
		expect(options.url).toBe(
			`/workspace/${SAVED}/modules/crm/tables/contacts/records/7/files`,
		);
		expect(options.body).toBeUndefined();
		expect(Object.keys(options.formData ?? {})).toEqual(['file']);
		const file = options.formData?.file as File;
		expect(file).toBeInstanceOf(Blob);
		expect(file.name).toBe('scan.pdf');
		expect(file.type).toBe('application/pdf');
		expect(await file.text()).toBe('%PDF');
		expect(result).toEqual({ data: { name: 'scan.pdf', size: 4 } });
	});

	it('uploads a report template as multipart', async () => {
		const answer = { data: { fileName: 'carbone-report000001.docx' } };
		transport.mockResolvedValueOnce(answer);
		const result = await call('reports.uploadTemplate', {
			reportId: 'report000001',
			file: {
				base64: Buffer.from('PK').toString('base64'),
				filename: 'invoice.docx',
				contentType:
					'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
			},
		});
		const { options } = lastRequest();
		expect(options.method).toBe('POST');
		expect(options.url).toBe(`/workspace/${SAVED}/reports/report000001/files`);
		expect(options.body).toBeUndefined();
		const file = options.formData?.file as File;
		expect(file).toBeInstanceOf(Blob);
		expect(file.name).toBe('invoice.docx');
		expect(await file.text()).toBe('PK');
		expect(result).toEqual(answer);
	});

	it('returns a downloaded report template as a file', async () => {
		const bytes = new Uint8Array([0x50, 0x4b, 0x03, 0x04]);
		transport.mockResolvedValueOnce({
			bytes,
			contentType:
				'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
		});
		const file = await call('reports.downloadTemplate', {
			reportId: 'report000001',
			fileName: 'invoice.docx',
		});
		const { config, options } = lastRequest();
		expect(options.responseType).toBe('binary');
		expect(options.url).toBe(
			`/workspace/${SAVED}/reports/report000001/files/invoice.docx`,
		);
		expect(config.HEADERS).toMatchObject({ Accept: '*/*' });
		expect(file).toEqual({
			contentType:
				'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
			byteLength: 4,
			filename: 'invoice.docx',
			contentBase64: Buffer.from(bytes).toString('base64'),
		});
	});

	it('returns a view export as an xlsx file named after the view', async () => {
		transport.mockResolvedValueOnce({
			bytes: new Uint8Array([1, 2, 3]),
			contentType:
				'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
		});
		const file = await call('views.exportXlsx', { viewId: 'view00000009' });
		expect(lastRequest().options).toMatchObject({
			method: 'POST',
			url: `/workspace/${SAVED}/export/view/view00000009/xlsx`,
			responseType: 'binary',
		});
		expect(file).toMatchObject({
			filename: 'view-view00000009.xlsx',
			byteLength: 3,
		});
	});

	it('answers deleted for a webhook delete, which comes back empty', async () => {
		transport.mockResolvedValueOnce(undefined);
		expect(
			await call('webhooks.delete', { webhookId: 'webhook00001' }),
		).toEqual({
			deleted: true,
		});
		expect(lastRequest().options).toMatchObject({
			method: 'DELETE',
			url: `/workspace/${SAVED}/webhooks/webhook00001`,
		});
	});

	it('encodes a name as one path value and refuses dot segments', () => {
		expect(encodeNinoxPathValue('tableName', 'Orders & Returns')).toBe(
			'Orders%20%26%20Returns',
		);
		expect(encodeNinoxPathValue('reportId', 'x/../webhooks')).toBe(
			'x%2F..%2Fwebhooks',
		);
		expect(() => encodeNinoxPathValue('reportId', '..')).toThrow(
			'Invalid Ninox path value: reportId',
		);
	});
});

describe('generated validation, errors and logs', () => {
	it('rejects unknown and missing fields before sending', async () => {
		await expect(call('views.get', { id: 'abcdefghijkl' })).rejects.toThrow(
			/Invalid Ninox request for views\.get/,
		);
		await expect(
			call('fields.update', {
				moduleName: 'crm',
				tableName: 'contacts',
				fieldName: 'status',
				colour: 'red',
			}),
		).rejects.toThrow(/1 unknown field; fields\.update takes/);
		expect(transport).not.toHaveBeenCalled();
		expect(issueLocation(['values', 'Secret Salary'])).toBe('values');
	});

	it('returns what Ninox sent and warns when it differs from the description', async () => {
		transport.mockResolvedValueOnce({ roles: 'admin' });
		expect(await call('roles.list', {})).toEqual({ roles: 'admin' });
		expect(warn).toHaveBeenCalledWith(
			expect.stringContaining('Unexpected Ninox response for roles.list'),
		);
	});

	it("passes Ninox's error through with its status and the workspace hint", async () => {
		transport.mockRejectedValueOnce(
			new ApiError(
				{ method: 'GET', url: '/workspace/x/roles' },
				{
					url: 'https://go.ninox.com/api/v1/workspace/x/roles',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: 'Workspace orchestrator error',
				},
				'Unauthorized',
			),
		);
		await expect(call('roles.list', {})).rejects.toMatchObject({
			status: 401,
			message: expect.stringMatching(/No workspace has this id/),
		});
	});

	it('clears a script with null where Ninox says null removes it', async () => {
		await call('modules.update', { moduleName: 'crm', afterOpen: null });
		expect(lastRequest().options.body).toEqual({ afterOpen: null });
		await call('components.update', {
			componentId: 'abcdefghijkl',
			onClick: null,
			onChange: null,
		});
		expect(lastRequest().options.body).toEqual({
			onClick: null,
			onChange: null,
		});
	});

	it('keeps a template file name out of the log', async () => {
		await call('reports.deleteTemplate', {
			reportId: 'report000001',
			fileName: 'AliceSmith_medical.docx',
		});
		expect(logEvent).toHaveBeenCalledWith(
			expect.anything(),
			'ninox.reports.deleteTemplate',
			{ workspaceId: SAVED, reportId: 'report000001' },
			'completed',
		);
	});

	it('logs the route ids, never the body', async () => {
		await call('scripts.executeAsync', {
			moduleName: 'crm',
			tableName: 'contacts',
			rowId: 1,
			script: 'secret script text',
		});
		expect(logEvent).toHaveBeenCalledWith(
			expect.anything(),
			'ninox.scripts.executeAsync',
			{ workspaceId: SAVED },
			'completed',
		);
		expect(JSON.stringify(logEvent.mock.calls)).not.toContain('secret');
	});
});
