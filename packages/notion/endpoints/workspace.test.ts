import type { ApiRequestOptions } from 'corsair/http';
import { request } from 'corsair/http';
import type { NotionContext } from '../index';
import { notion } from '../index';
import { workspaceInputs, workspaceOutputs } from './workspace-schemas';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));
const transport = jest.mocked(request);
const plugin = notion({ authType: 'api_key' });
const endpoints = plugin.endpoints!;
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
const upsertPage = jest.fn();
const db: NotionContext['db'] = {
	pages: { ...entityStore(), upsertByEntityId: upsertPage },
	blocks: entityStore(),
	databases: entityStore(),
	users: entityStore(),
};
// The handlers use the page writer and account lookup. The request mock replaces network access, and the event logger skips persistence without a database.
const ctx = {
	key: 'test',
	endpoints: {},
	options: {},
	$getAccountId: async () => 'test-account',
	db,
} as NotionContext;
const sourceId = { data_source_id: 'source' };
const commentId = { comment_id: 'comment' };
const parent = { database_id: 'db' };
beforeEach(() => {
	transport.mockReset();
	upsertPage.mockReset();
});
const sourceResponse = { object: 'data_source', id: 'source' };
const commentResponse = { object: 'comment', id: 'comment' };
const emptyList = {
	object: 'list',
	results: [],
	has_more: false,
	next_cursor: null,
};
function expectRequest(
	method: string,
	url: string,
	options: Partial<ApiRequestOptions> = {},
	version = '2026-12-01',
) {
	expect(transport).toHaveBeenCalledWith(
		expect.objectContaining({
			HEADERS: expect.objectContaining({ 'Notion-Version': version }),
		}),
		expect.objectContaining({ method, url, ...options }),
	);
}
it('retains the legacy database API and enumerates every source on the modern API', async () => {
	transport
		.mockResolvedValueOnce({ id: 'db', properties: {} })
		.mockResolvedValueOnce({
			data_sources: [
				{ id: 'a', name: 'First' },
				{ id: 'b', name: 'Second' },
			],
		});
	await endpoints.databases.getDatabase(ctx, parent);
	expectRequest('GET', 'v1/databases/db', {}, '2022-06-28');
	expect(await endpoints.databases.listDataSources(ctx, parent)).toHaveLength(
		2,
	);
	expectRequest('GET', 'v1/databases/db');
});
it('retrieves a source and lists its templates with a cursor', async () => {
	transport.mockResolvedValueOnce(sourceResponse);
	await endpoints.dataSources.get(ctx, sourceId);
	expectRequest('GET', 'v1/data_sources/source');
	transport.mockResolvedValueOnce({
		templates: [],
		has_more: false,
		next_cursor: null,
	});
	await endpoints.dataSources.listTemplates(ctx, {
		...sourceId,
		start_cursor: 'next',
	});
	expectRequest('GET', 'v1/data_sources/source/templates', {
		query: { start_cursor: 'next' },
	});
});
it('searches only data sources', async () => {
	transport.mockResolvedValueOnce(emptyList);
	await endpoints.dataSources.search(ctx, { query: 'Roadmap' });
	expectRequest('POST', 'v1/search', {
		body: {
			query: 'Roadmap',
			filter: { property: 'object', value: 'data_source' },
		},
	});
});
it('sends projected properties in the query string and filters and pagination in the POST body', async () => {
	const body = {
		page_size: 1,
		start_cursor: 'next',
		filter: { property: 'Done', checkbox: { equals: true } },
	};
	transport.mockResolvedValueOnce(emptyList);
	await endpoints.dataSources.query(ctx, {
		...sourceId,
		...body,
		filter_properties: ['Name', 'Done'],
	});
	expectRequest('POST', 'v1/data_sources/source/query', {
		query: { filter_properties: ['Name', 'Done'] },
		body,
	});
});
it('creates and updates a source and creates a page beneath that source', async () => {
	const properties = { Name: { type: 'title', title: {} } };
	transport.mockResolvedValueOnce(sourceResponse);
	await endpoints.dataSources.create(ctx, { parent, properties });
	expectRequest('POST', 'v1/data_sources', { body: { parent, properties } });
	transport.mockResolvedValueOnce(sourceResponse);
	await endpoints.dataSources.update(ctx, { ...sourceId, properties });
	expectRequest('PATCH', 'v1/data_sources/source', { body: { properties } });
	expect(plugin.endpointMeta?.['dataSources.update']?.riskLevel).toBe(
		'destructive',
	);
	transport.mockResolvedValueOnce({ object: 'page', id: 'page' });
	await endpoints.dataSources.createPage(ctx, { ...sourceId, properties: {} });
	expectRequest('POST', 'v1/pages', {
		body: { parent: { type: 'data_source_id', ...sourceId }, properties: {} },
	});
});
it('reads a comment and pages through a block discussion', async () => {
	transport.mockResolvedValueOnce(commentResponse);
	await endpoints.comments.get(ctx, commentId);
	expectRequest('GET', 'v1/comments/comment');
	transport.mockResolvedValueOnce(emptyList);
	await endpoints.comments.list(ctx, {
		block_id: 'block',
		start_cursor: 'next',
	});
	expectRequest('GET', 'v1/comments', {
		query: { block_id: 'block', start_cursor: 'next' },
	});
});
it('creates, edits and deletes a discussion reply', async () => {
	const reply = { discussion_id: 'thread', markdown: 'Done' };
	transport.mockResolvedValueOnce(commentResponse);
	await endpoints.comments.create(ctx, reply);
	expectRequest('POST', 'v1/comments', { body: reply });
	transport.mockResolvedValueOnce(commentResponse);
	await endpoints.comments.update(ctx, { ...commentId, markdown: 'Updated' });
	expectRequest('PATCH', 'v1/comments/comment', {
		body: { markdown: 'Updated' },
	});
	transport.mockResolvedValueOnce(commentResponse);
	await endpoints.comments.delete(ctx, commentId);
	expectRequest('DELETE', 'v1/comments/comment', { body: undefined });
	expect(plugin.endpointMeta?.['comments.delete']?.riskLevel).toBe(
		'destructive',
	);
});
it('requires one comment target and one content format', () => {
	const input = workspaceInputs.commentsCreate;
	expect(input.safeParse({ markdown: 'hi' }).success).toBe(false);
	expect(
		input.safeParse({
			discussion_id: 'x',
			parent: { page_id: 'p' },
			markdown: 'hi',
		}).success,
	).toBe(false);
	expect(
		input.safeParse({ parent: { block_id: 'b' }, markdown: 'a', rich_text: [] })
			.success,
	).toBe(false);
	expect(
		input.safeParse({
			parent: { page_id: 'p' },
			rich_text: [{ text: { content: 'hi' } }],
		}).success,
	).toBe(true);
});
it('accepts mixed wiki results and partial comments', () => {
	const results = [
		{ object: 'page', id: 'p' },
		{ object: 'data_source', id: 's', properties: {} },
	];
	expect(
		workspaceOutputs.dataSourcesQuery.parse({
			object: 'list',
			results,
			has_more: false,
			next_cursor: null,
		}).results,
	).toEqual(results);
	expect(
		workspaceOutputs.commentsDelete.parse({ object: 'comment', id: 'c' }).id,
	).toBe('c');
});

it('rejects ambiguous comment targets before sending and malformed replies after transport', async () => {
	await expect(
		endpoints.comments.create(ctx, {
			parent: { page_id: 'p' },
			discussion_id: 'd',
			markdown: 'Hi',
		}),
	).rejects.toThrow();
	expect(transport).not.toHaveBeenCalled();
	transport.mockResolvedValueOnce({ object: 'page', id: 'p' });
	await expect(endpoints.comments.get(ctx, commentId)).rejects.toThrow();
});

it('indexes the created row under its data source, and returns it if local storage fails', async () => {
	const properties = { Status: { type: 'status', status: { name: 'Open' } } };
	const page = { object: 'page', id: 'page', properties };
	transport.mockResolvedValue(page);
	expect(
		await endpoints.dataSources.createPage(ctx, { ...sourceId, properties }),
	).toEqual(page);
	expect(upsertPage).toHaveBeenCalledWith(
		'page',
		expect.objectContaining({
			parent_id: sourceId.data_source_id,
			parent_type: 'data_source_id',
			properties_json: JSON.stringify(properties),
		}),
	);
	upsertPage.mockRejectedValueOnce(new Error('store unavailable'));
	const warning = jest.spyOn(console, 'warn').mockImplementation(() => {});
	try {
		expect(
			await endpoints.dataSources.createPage(ctx, { ...sourceId, properties }),
		).toEqual(page);
		expect(warning).toHaveBeenCalled();
	} finally {
		warning.mockRestore();
	}
});
