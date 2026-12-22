import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { NotionContext } from '../index';
import { notion } from '../index';
import {
	notionGeneratedEndpointMeta,
	notionGeneratedEndpointsNested,
} from './generated/catalog';
import type { NotionOperation, OpenApiSchema } from './manifest';
import { definition, notionOperation, notionOperationIds } from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';
import { encodeNotionPathValue, issueLocation } from './operations';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));
const transport = jest.mocked(request);
const plugin = notion({ authType: 'api_key' });
type Call = (ctx: NotionContext, input: unknown) => Promise<unknown>;
const api = plugin.endpoints as unknown as Record<string, Record<string, Call>>;
const call = (id: string, input: unknown) => {
	const [group, name] = id.split('.') as [string, string];
	return api[group]![name]!(ctx, input);
};

function entityStore() {
	return {
		findByEntityId: jest.fn(),
		existsByEntityId: jest.fn(),
		findIdByEntityId: jest.fn(),
		findById: jest.fn(),
		findManyByEntityIds: jest.fn(),
		list: jest.fn(),
		search: jest.fn(),
		upsertByEntityId: jest.fn(),
		deleteById: jest.fn(),
		deleteByEntityId: jest.fn(),
		count: jest.fn(),
	};
}
const db = {
	pages: entityStore(),
	blocks: entityStore(),
	databases: entityStore(),
	users: entityStore(),
};
const ctx = {
	key: 'test-key',
	endpoints: {},
	options: {},
	$getAccountId: async () => 'test-account',
	db,
} as unknown as NotionContext;

const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
beforeEach(() => {
	transport.mockReset();
	transport.mockResolvedValue({});
	warn.mockClear();
	for (const store of Object.values(db)) store.upsertByEntityId.mockReset();
});

function lastRequest(): { config: OpenAPIConfig; options: ApiRequestOptions } {
	const [config, options] = transport.mock.calls.at(-1)!;
	return { config, options };
}

const page = { object: 'page', id: 'page-1' };
const list = {
	object: 'list',
	results: [],
	has_more: false,
	next_cursor: 'c2',
};

/**
 * One call per generated operation: the input it takes and the request it
 * must send (method, path, query, JSON body). Multipart bodies are checked
 * separately below.
 */
const CASES: Record<
	string,
	{
		input: Record<string, unknown>;
		method: string;
		url: string;
		query?: Record<string, unknown>;
		body?: Record<string, unknown>;
	}
> = {
	'users.me': { input: {}, method: 'GET', url: '/v1/users/me' },
	'pages.get': {
		input: { page_id: 'page-1', filter_properties: ['title', 'Status'] },
		method: 'GET',
		url: '/v1/pages/page-1',
		query: { filter_properties: ['title', 'Status'] },
	},
	'pages.update': {
		input: { page_id: 'page-1', in_trash: true, is_locked: false },
		method: 'PATCH',
		url: '/v1/pages/page-1',
		body: { in_trash: true, is_locked: false },
	},
	'pages.move': {
		input: { page_id: 'page-1', parent: { type: 'page_id', page_id: 'p2' } },
		method: 'POST',
		url: '/v1/pages/page-1/move',
		body: { parent: { type: 'page_id', page_id: 'p2' } },
	},
	'pages.getProperty': {
		input: {
			page_id: 'page-1',
			property_id: 'title',
			start_cursor: 'c1',
			page_size: 10,
		},
		method: 'GET',
		url: '/v1/pages/page-1/properties/title',
		query: { start_cursor: 'c1', page_size: 10 },
	},
	'pages.getMarkdown': {
		input: { page_id: 'page-1', include_transcript: true },
		method: 'GET',
		url: '/v1/pages/page-1/markdown',
		query: { include_transcript: true },
	},
	'pages.updateMarkdown': {
		input: {
			page_id: 'page-1',
			type: 'replace_content',
			replace_content: { new_str: '# Hello' },
			allow_async: true,
		},
		method: 'PATCH',
		url: '/v1/pages/page-1/markdown',
		body: {
			type: 'replace_content',
			replace_content: { new_str: '# Hello' },
			allow_async: true,
		},
	},
	'asyncTasks.get': {
		input: { task_id: 'task-1' },
		method: 'GET',
		url: '/v1/async_tasks/task-1',
	},
	'blocks.get': {
		input: { block_id: 'b1' },
		method: 'GET',
		url: '/v1/blocks/b1',
	},
	'blocks.update': {
		input: {
			block_id: 'b1',
			paragraph: { rich_text: [{ text: { content: 'Hi' } }] },
		},
		method: 'PATCH',
		url: '/v1/blocks/b1',
		body: { paragraph: { rich_text: [{ text: { content: 'Hi' } }] } },
	},
	'blocks.delete': {
		input: { block_id: 'b1' },
		method: 'DELETE',
		url: '/v1/blocks/b1',
	},
	'databases.create': {
		input: {
			parent: { type: 'page_id', page_id: 'p1' },
			title: [{ text: { content: 'Tasks' } }],
			initial_data_source: { properties: { Name: { title: {} } } },
		},
		method: 'POST',
		url: '/v1/databases',
		body: {
			parent: { type: 'page_id', page_id: 'p1' },
			title: [{ text: { content: 'Tasks' } }],
			initial_data_source: { properties: { Name: { title: {} } } },
		},
	},
	'databases.update': {
		input: { database_id: 'd1', is_inline: true },
		method: 'PATCH',
		url: '/v1/databases/d1',
		body: { is_inline: true },
	},
	'fileUploads.create': {
		input: { mode: 'multi_part', filename: 'a.txt', number_of_parts: 2 },
		method: 'POST',
		url: '/v1/file_uploads',
		body: { mode: 'multi_part', filename: 'a.txt', number_of_parts: 2 },
	},
	'fileUploads.list': {
		input: { status: 'uploaded', start_cursor: 'c1', page_size: 5 },
		method: 'GET',
		url: '/v1/file_uploads',
		query: { status: 'uploaded', start_cursor: 'c1', page_size: 5 },
	},
	'fileUploads.complete': {
		input: { file_upload_id: 'f1' },
		method: 'POST',
		url: '/v1/file_uploads/f1/complete',
	},
	'fileUploads.get': {
		input: { file_upload_id: 'f1' },
		method: 'GET',
		url: '/v1/file_uploads/f1',
	},
	'customEmojis.list': {
		input: { name: 'party', page_size: 1 },
		method: 'GET',
		url: '/v1/custom_emojis',
		query: { name: 'party', page_size: 1 },
	},
	'views.list': {
		input: { database_id: 'd1', start_cursor: 'c1' },
		method: 'GET',
		url: '/v1/views',
		query: { database_id: 'd1', start_cursor: 'c1' },
	},
	'views.create': {
		input: { data_source_id: 's1', name: 'Open', type: 'table' },
		method: 'POST',
		url: '/v1/views',
		body: { data_source_id: 's1', name: 'Open', type: 'table' },
	},
	'views.get': { input: { view_id: 'v1' }, method: 'GET', url: '/v1/views/v1' },
	'views.update': {
		input: { view_id: 'v1', name: 'Renamed', filter: null },
		method: 'PATCH',
		url: '/v1/views/v1',
		body: { name: 'Renamed', filter: null },
	},
	'views.delete': {
		input: { view_id: 'v1' },
		method: 'DELETE',
		url: '/v1/views/v1',
	},
	'views.createQuery': {
		input: { view_id: 'v1', page_size: 20 },
		method: 'POST',
		url: '/v1/views/v1/queries',
		body: { page_size: 20 },
	},
	'views.getQueryResults': {
		input: { view_id: 'v1', query_id: 'q1', start_cursor: 'c2' },
		method: 'GET',
		url: '/v1/views/v1/queries/q1',
		query: { start_cursor: 'c2' },
	},
	'views.deleteQuery': {
		input: { view_id: 'v1', query_id: 'q1' },
		method: 'DELETE',
		url: '/v1/views/v1/queries/q1',
	},
	'meetingNotes.create': {
		input: {
			source: { type: 'file_upload', file_upload_id: 'f1' },
			parent: { type: 'page_id', page_id: 'p1' },
			language: 'en',
		},
		method: 'POST',
		url: '/v1/blocks/meeting_notes',
		body: {
			source: { type: 'file_upload', file_upload_id: 'f1' },
			parent: { type: 'page_id', page_id: 'p1' },
			language: 'en',
		},
	},
	'meetingNotes.query': {
		input: { limit: 5 },
		method: 'POST',
		url: '/v1/blocks/meeting_notes/query',
		body: { limit: 5 },
	},
	'meetingNotes.createPage': {
		input: { parent: { type: 'page_id', page_id: 'p1' }, title: 'Sync' },
		method: 'POST',
		url: '/v1/meeting_notes',
		body: { parent: { type: 'page_id', page_id: 'p1' }, title: 'Sync' },
	},
	'meetingNotes.updatePage': {
		input: {
			meeting_note_id: 'm1',
			calendar_event: {
				calendar: { account_id: 'a', calendar_id: 'c' },
				event_id: 'e',
			},
		},
		method: 'PATCH',
		url: '/v1/meeting_notes/m1',
		body: {
			calendar_event: {
				calendar: { account_id: 'a', calendar_id: 'c' },
				event_id: 'e',
			},
		},
	},
	'agents.query': {
		input: { query: 'triage', start_cursor: 'c1', page_size: 10 },
		method: 'POST',
		url: '/v1/agents/query',
		body: { query: 'triage', start_cursor: 'c1', page_size: 10 },
	},
	'agents.get': {
		input: { agent_id: 'notion_ai', verbose: true },
		method: 'GET',
		url: '/v1/agents/notion_ai',
		query: { verbose: true },
	},
	'agents.delete': {
		input: { agent_id: 'a1' },
		method: 'DELETE',
		url: '/v1/agents/a1',
	},
	'agents.update': {
		input: { agent_id: 'a1', status: 'disabled' },
		method: 'PATCH',
		url: '/v1/agents/a1',
		body: { status: 'disabled' },
	},
	'agents.getInsights': {
		input: { agent_id: 'a1', start_time: 1, end_time: 2 },
		method: 'GET',
		url: '/v1/agents/a1/insights',
		query: { start_time: 1, end_time: 2 },
	},
	'agents.updateCreditLimit': {
		input: { agent_id: 'a1', credit_limit: null },
		method: 'PATCH',
		url: '/v1/agents/a1/credit_limit',
		body: { credit_limit: null },
	},
	'agents.batch': {
		input: {
			operations: [
				{
					action: 'update_status',
					agent_id: 'a1',
					fields: { status: 'active' },
				},
			],
		},
		method: 'POST',
		url: '/v1/agents/batch',
		body: {
			operations: [
				{
					action: 'update_status',
					agent_id: 'a1',
					fields: { status: 'active' },
				},
			],
		},
	},
	'skills.listPlugins': {
		input: { page_size: 2 },
		method: 'GET',
		url: '/v1/ai/plugins',
		query: { page_size: 2 },
	},
	'skills.getPlugin': {
		input: { id: 'plug' },
		method: 'GET',
		url: '/v1/ai/plugins/plug',
	},
	'skills.get': { input: { id: 's1' }, method: 'GET', url: '/v1/ai/skills/s1' },
	'sessions.send': {
		input: { agent_id: 'a1', message: 'Summarize the week' },
		method: 'POST',
		url: '/v1/sessions',
		body: { agent_id: 'a1', message: 'Summarize the week' },
	},
	'sessions.get': {
		input: { session_id: 's1' },
		method: 'GET',
		url: '/v1/sessions/s1',
	},
	'sessions.query': {
		input: { page_size: 3, start_cursor: 'c1' },
		method: 'POST',
		url: '/v1/sessions/query',
		body: { page_size: 3, start_cursor: 'c1' },
	},
	'sessions.queryEvents': {
		input: { session_id: 's1', page_size: 3 },
		method: 'POST',
		url: '/v1/sessions/s1/events/query',
		body: { page_size: 3 },
	},
	'sessions.cancel': {
		input: { session_id: 's1' },
		method: 'POST',
		url: '/v1/sessions/s1/cancel',
		body: {},
	},
};
const MULTIPART = ['fileUploads.send', 'skills.upload'];

describe('generated catalog', () => {
	it('covers every generated operation exactly once, beside the hand-written ones', () => {
		const ids = Object.keys(notionGeneratedEndpointMeta).sort();
		expect(ids).toHaveLength(47);
		expect([...notionOperationIds].sort()).toEqual(ids);
		expect([...Object.keys(CASES), ...MULTIPART].sort()).toEqual(ids);
		const nested = Object.entries(notionGeneratedEndpointsNested).flatMap(
			([group, ops]) => Object.keys(ops).map((op) => `${group}.${op}`),
		);
		expect(nested.sort()).toEqual(ids);
		// The 27 hand-written operations keep their names next to these.
		expect(Object.keys(plugin.endpointMeta ?? {})).toHaveLength(74);
		expect(Object.keys(plugin.endpointSchemas ?? {})).toHaveLength(74);
		expect(plugin.endpoints?.pages.createPage).toBeDefined();
		expect(plugin.endpoints?.pages.get).toBeDefined();
	});

	it('resolves every schema reference and builds every input and output schema', () => {
		const missing: string[] = [];
		const walk = (value: unknown) => {
			if (Array.isArray(value)) return value.forEach(walk);
			if (!value || typeof value !== 'object') return;
			const ref = (value as OpenApiSchema).$ref;
			if (ref) {
				try {
					definition(ref);
				} catch {
					missing.push(ref);
				}
			}
			Object.values(value).forEach(walk);
		};
		for (const id of notionOperationIds) {
			const operation: NotionOperation = notionOperation(id);
			walk(operation.input);
			walk(operation.output);
			expect(['GET', 'POST', 'PATCH', 'DELETE']).toContain(operation.method);
			for (const [field, location] of operation.fields) {
				expect(operation.input.properties).toHaveProperty(field);
				if (location === 'path') expect(operation.path).toContain(`{${field}}`);
			}
			expect(inputSchema(id)).toBeDefined();
			expect(outputSchema(id)).toBeDefined();
		}
		expect(missing).toEqual([]);
	});
});

describe('generated requests', () => {
	it.each(Object.entries(CASES))(
		'%s sends its route with Notion-Version 2026-12-01',
		async (id, { input, method, url, query, body }) => {
			await call(id, input);
			const { config, options } = lastRequest();
			expect(config.HEADERS).toEqual({ 'Notion-Version': '2026-12-01' });
			expect(config.TOKEN).toBe('test-key');
			expect(options.method).toBe(method);
			expect(options.url).toBe(url);
			expect(options.query).toEqual(query ?? {});
			if (body) {
				expect(options.body).toEqual(body);
				expect(options.mediaType).toBe('application/json');
			} else if (method === 'GET' || method === 'DELETE') {
				expect(options.body).toBeUndefined();
			}
			expect(options.formData).toBeUndefined();
		},
	);

	it('sends a file upload part as multipart with its part number as text', async () => {
		await call('fileUploads.send', {
			file_upload_id: 'f1',
			part_number: 2,
			file: {
				base64: Buffer.from('hello').toString('base64'),
				filename: 'hello.txt',
				contentType: 'text/plain',
			},
		});
		const { config, options } = lastRequest();
		expect(config.HEADERS).toEqual({ 'Notion-Version': '2026-12-01' });
		expect(options).toMatchObject({
			method: 'POST',
			url: '/v1/file_uploads/f1/send',
		});
		// No Content-Type: fetch writes the multipart boundary.
		expect(options.mediaType).toBeUndefined();
		expect(options.body).toBeUndefined();
		const file = options.formData?.file as File;
		expect(file).toBeInstanceOf(File);
		expect(file.name).toBe('hello.txt');
		expect(file.type).toBe('text/plain');
		expect(await file.text()).toBe('hello');
		expect(options.formData?.part_number).toBe('2');
	});

	it('uploads a skill archive as multipart', async () => {
		await call('skills.upload', {
			id: 'skill-page',
			file: {
				base64: Buffer.from([0x1f, 0x8b, 0]).toString('base64'),
				filename: 'skill.tar.gz',
				contentType: 'application/gzip',
			},
		});
		const { options } = lastRequest();
		expect(options.url).toBe('/v1/ai/skills/skill-page/upload');
		const file = options.formData?.file as File;
		expect(file.name).toBe('skill.tar.gz');
		expect(new Uint8Array(await file.arrayBuffer())).toEqual(
			new Uint8Array([0x1f, 0x8b, 0]),
		);
	});

	it('refuses an upload part over 20 MB before sending it', async () => {
		const big = Buffer.alloc(20 * 1024 * 1024 + 1).toString('base64');
		await expect(
			call('fileUploads.send', {
				file_upload_id: 'f1',
				file: { base64: big, filename: 'big.bin' },
			}),
		).rejects.toThrow(/limit/);
		expect(transport).not.toHaveBeenCalled();
	});

	it('passes cursors through and returns the next one', async () => {
		transport.mockResolvedValueOnce(list);
		const result = (await call('fileUploads.list', {
			start_cursor: 'c1',
			page_size: 100,
		})) as typeof list;
		expect(lastRequest().options.query).toEqual({
			start_cursor: 'c1',
			page_size: 100,
		});
		expect(result.next_cursor).toBe('c2');
		await expect(call('fileUploads.list', { page_size: 101 })).rejects.toThrow(
			/page_size/,
		);
	});

	it('encodes path values whole', async () => {
		await call('pages.get', { page_id: '../users/me' });
		expect(lastRequest().options.url).toBe('/v1/pages/..%2Fusers%2Fme');
		expect(() => encodeNotionPathValue('page_id', '..')).toThrow();
		expect(() => encodeNotionPathValue('page_id', '')).toThrow();
	});
	it('sends property ids Notion returned percent-encoded as they are', async () => {
		await call('pages.getProperty', {
			page_id: 'p1',
			property_id: 'notion%3A%2F%2Ftasks%2Fstatus_property',
		});
		expect(lastRequest().options.url).toBe(
			'/v1/pages/p1/properties/notion%3A%2F%2Ftasks%2Fstatus_property',
		);
		await call('pages.getProperty', { page_id: 'p1', property_id: '50% off' });
		expect(lastRequest().options.url).toBe(
			'/v1/pages/p1/properties/50%25%20off',
		);
		expect(() => encodeNotionPathValue('page_id', '%2E%2E')).toThrow();
	});
});

describe('generated validation and errors', () => {
	it('rejects unknown and missing fields without quoting property names', async () => {
		await expect(call('pages.get', { pageId: 'x' })).rejects.toThrow(/page_id/);
		await expect(
			call('pages.get', { page_id: 'x', archived: true }),
		).rejects.toThrow(
			/1 unknown field; pages\.get takes page_id, filter_properties/,
		);
		expect(transport).not.toHaveBeenCalled();
		expect(issueLocation(['properties', 'Secret Salary', 'number'])).toBe(
			'properties',
		);
	});

	it('keeps nested fields the description leaves out, for Notion to judge', async () => {
		await call('pages.update', {
			page_id: 'p',
			icon: { type: 'emoji', emoji: '🧪', future_field: 1 },
		});
		expect(lastRequest().options.body).toEqual({
			icon: { type: 'emoji', emoji: '🧪', future_field: 1 },
		});
	});

	it('returns what Notion sent and warns when it differs from the description', async () => {
		transport.mockResolvedValueOnce({ object: 'user', id: 7 });
		expect(await call('users.me', {})).toEqual({ object: 'user', id: 7 });
		expect(warn).toHaveBeenCalledWith(
			expect.stringContaining('Unexpected Notion response for users.me'),
		);
	});

	it("passes Notion's error through with its status and code", async () => {
		transport.mockRejectedValueOnce(
			new ApiError(
				{ method: 'GET', url: '/v1/agents/notion_ai' },
				{
					url: 'https://api.notion.com/v1/agents/notion_ai',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						code: 'validation_error',
						message: 'This endpoint requires a business plan',
					},
				},
				'Bad Request: This endpoint requires a business plan',
			),
		);
		await expect(
			call('agents.get', { agent_id: 'notion_ai' }),
		).rejects.toMatchObject({
			status: 400,
			body: { code: 'validation_error' },
		});
	});
});

describe('generated results saved locally', () => {
	it('saves a full page with its parent and properties', async () => {
		transport.mockResolvedValueOnce({
			...page,
			created_time: '2026-12-06T00:00:00.000Z',
			in_trash: false,
			parent: {
				type: 'data_source_id',
				data_source_id: 's1',
				database_id: 'd1',
			},
			properties: { Name: { id: 'title', type: 'title', title: [] } },
		});
		await call('pages.get', { page_id: 'page-1' });
		expect(db.pages.upsertByEntityId).toHaveBeenCalledWith(
			'page-1',
			expect.objectContaining({
				parent_type: 'data_source_id',
				parent_id: 's1',
				database_id: 'd1',
				archived: false,
				properties_json: JSON.stringify({
					Name: { id: 'title', type: 'title', title: [] },
				}),
			}),
		);
	});

	it('skips partial objects and saves database titles as text', async () => {
		transport.mockResolvedValueOnce(page);
		await call('pages.get', { page_id: 'page-1' });
		expect(db.pages.upsertByEntityId).not.toHaveBeenCalled();

		transport.mockResolvedValueOnce({
			object: 'database',
			id: 'd1',
			title: [{ type: 'text', plain_text: 'Tasks' }],
			description: [],
			parent: { type: 'page_id', page_id: 'p1' },
		});
		await call('databases.update', { database_id: 'd1', is_inline: false });
		expect(db.databases.upsertByEntityId).toHaveBeenCalledWith(
			'd1',
			expect.objectContaining({
				title: 'Tasks',
				description: '',
				parent_type: 'page_id',
				parent_id: 'p1',
			}),
		);
	});

	it('saves each block of a list and the bot user', async () => {
		const note = (id: string) => ({
			object: 'block',
			id,
			type: 'meeting_notes',
			parent: { type: 'page_id', page_id: 'p1' },
		});
		transport.mockResolvedValueOnce({
			results: [note('n1'), note('n2')],
			has_more: false,
		});
		await call('meetingNotes.query', {});
		expect(db.blocks.upsertByEntityId).toHaveBeenCalledTimes(2);

		transport.mockResolvedValueOnce({ object: 'user', id: 'bot', type: 'bot' });
		await call('users.me', {});
		expect(db.users.upsertByEntityId).toHaveBeenCalledWith(
			'bot',
			expect.objectContaining({ type: 'bot' }),
		);
	});

	it('does not save a page read with filter_properties over the full copy', async () => {
		transport.mockResolvedValueOnce({
			...page,
			created_time: '2026-12-06T00:00:00.000Z',
			properties: { Name: { id: 'title', type: 'title', title: [] } },
		});
		await call('pages.get', {
			page_id: 'page-1',
			filter_properties: ['title'],
		});
		expect(db.pages.upsertByEntityId).not.toHaveBeenCalled();
	});

	it('still answers when the local save fails, without logging the value', async () => {
		db.blocks.upsertByEntityId.mockRejectedValueOnce(new Error('db down'));
		const block = { object: 'block', id: 'b1', type: 'paragraph' };
		transport.mockResolvedValueOnce(block);
		expect(await call('blocks.get', { block_id: 'b1' })).toMatchObject(block);
		expect(warn).toHaveBeenCalledWith(
			'Failed to save a result of notion.blocks.get: Error',
		);
	});
});
