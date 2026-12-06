import { request } from 'corsair/http';
import { notion } from '../index';
import { workspaceInputs, workspaceOutputs } from './workspace-schemas';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));
const transport = jest.mocked(request);
const plugin = notion({ authType: 'api_key' });
const endpoints = plugin.endpoints!;
const ctx = { key: 'test', db: {}, $getAccountId: async () => null } as never;
const sourceId = { data_source_id: 'source' };
const commentId = { comment_id: 'comment' };
const parent = { database_id: 'db' };
beforeEach(() => transport.mockReset());
function expectRequest(
	method: string,
	url: string,
	options: Record<string, unknown> = {},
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
	await endpoints.dataSources.get(ctx, sourceId);
	expectRequest('GET', 'v1/data_sources/source');
	await endpoints.dataSources.listTemplates(ctx, {
		...sourceId,
		start_cursor: 'next',
	});
	expectRequest('GET', 'v1/data_sources/source/templates', {
		query: { start_cursor: 'next' },
	});
});
it('searches only data sources', async () => {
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
	await endpoints.dataSources.create(ctx, { parent, properties });
	expectRequest('POST', 'v1/data_sources', { body: { parent, properties } });
	await endpoints.dataSources.update(ctx, { ...sourceId, properties });
	expectRequest('PATCH', 'v1/data_sources/source', { body: { properties } });
	expect(plugin.endpointMeta?.['dataSources.update']?.riskLevel).toBe(
		'destructive',
	);
	await endpoints.dataSources.createPage(ctx, { ...sourceId, properties: {} });
	expectRequest('POST', 'v1/pages', {
		body: { parent: { type: 'data_source_id', ...sourceId }, properties: {} },
	});
});
it('reads a comment and pages through a block discussion', async () => {
	await endpoints.comments.get(ctx, commentId);
	expectRequest('GET', 'v1/comments/comment');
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
	await endpoints.comments.create(ctx, reply);
	expectRequest('POST', 'v1/comments', { body: reply });
	await endpoints.comments.update(ctx, { ...commentId, markdown: 'Updated' });
	expectRequest('PATCH', 'v1/comments/comment', {
		body: { markdown: 'Updated' },
	});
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
