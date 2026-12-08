import { createHmac } from 'node:crypto';
import { logEventFromContext } from 'corsair/core';
import { bindWebhooksRecursively } from '../../corsair/core/webhooks/bind';
import { makeNotionRequest } from '../client';
import { notion } from '../index';
import { NotionWebhooks } from './index';

jest.mock('../client', () => ({ makeNotionRequest: jest.fn() }));
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn(async () => {}),
}));

const fetchPage = makeNotionRequest as jest.Mock;

// Shape from https://developers.notion.com/reference/webhooks-events-delivery
const event = (type: string) => ({
	id: '367cba44-b6f3-4c92-81e7-6a2e9a21bb87',
	timestamp: '2026-12-05T23:55:34.285Z',
	workspace_id: '13950b26-c203-4f3b-b97d-93ec06319565',
	workspace_name: 'Quantify Labs',
	subscription_id: '29d75c0d-5546-4414-8459-7b7a92f1fc4b',
	integration_id: '0ef2e755-4912-8096-91c1-00376a88a5ca',
	api_version: '2022-06-28',
	type,
	authors: [{ id: 'c7c11cca-1d73-471d-9b6e-bdef51470190', type: 'person' }],
	accessible_by: [{ id: '556a1abf-4f08-40c6-878a-75890d2a88ba', type: 'bot' }],
	attempt_number: 1,
	entity: { id: '153104cd-477e-80e3-b1e5-d6a1a2f9f3d6', type: 'page' },
	data: { parent: { id: 'a4e1', type: 'space' } },
});

const livePage = (edited: string) => ({
	object: 'page',
	id: '153104cd-477e-80e3-b1e5-d6a1a2f9f3d6',
	created_time: '2026-12-05T23:50:00.000Z',
	last_edited_time: edited,
	archived: false,
	url: 'https://www.notion.so/Spec-153104cd',
	parent: { type: 'database_id', database_id: 'db-1' },
	properties: { Name: { id: 'title', type: 'title', title: [] } },
});

function makeCtx(stored?: unknown) {
	const pages = {
		findByEntityId: jest.fn(async () => (stored ? { data: stored } : null)),
		upsertByEntityId: jest.fn(async () => ({ id: 'row-1' })),
		deleteByEntityId: jest.fn(async () => true),
	};
	return {
		ctx: {
			key: 'signing-secret',
			options: { key: 'api-tok' },
			database: {},
			db: { pages },
		} as any,
		pages,
	};
}

const req = (body: unknown) =>
	({
		payload: body,
		body,
		rawBody: JSON.stringify(body),
		headers: {},
		hubVerified: true,
	}) as any;

const handlers = {
	'page.created': NotionWebhooks.pageCreated,
	'page.content_updated': NotionWebhooks.pageContentUpdated,
	'page.properties_updated': NotionWebhooks.pagePropertiesUpdated,
	'page.moved': NotionWebhooks.pageMoved,
	'page.undeleted': NotionWebhooks.pageUndeleted,
};

beforeEach(() => fetchPage.mockReset());

describe('notion page webhooks', () => {
	it.each(Object.entries(handlers))(
		'%s matches its own type only and saves the fetched page',
		async (type, hook) => {
			const e = event(type);
			expect(hook.match(req(e))).toBe(true);
			expect(hook.match(req(event('page.deleted')))).toBe(false);

			fetchPage.mockResolvedValue(livePage('2026-12-05T23:55:00.000Z'));
			const { ctx, pages } = makeCtx();
			const res: any = await hook.handler(ctx, req(e));

			expect(res.success).toBe(true);
			expect(fetchPage).toHaveBeenCalledWith(
				`v1/pages/${e.entity.id}`,
				'api-tok',
			);
			expect(pages.upsertByEntityId).toHaveBeenCalledWith(
				e.entity.id,
				expect.objectContaining({
					database_id: 'db-1',
					parent_id: 'db-1',
					parent_type: 'database_id',
					properties_json: expect.any(String),
				}),
			);
		},
	);

	it('page.deleted removes the row without fetching', async () => {
		const e = event('page.deleted');
		const { ctx, pages } = makeCtx();
		const res: any = await NotionWebhooks.pageDeleted.handler(ctx, req(e));

		expect(res.success).toBe(true);
		expect(fetchPage).not.toHaveBeenCalled();
		expect(pages.deleteByEntityId).toHaveBeenCalledWith(e.entity.id);
	});

	it('does not overwrite a newer stored page with a late event', async () => {
		fetchPage.mockResolvedValue(livePage('2026-12-05T10:00:00.000Z'));
		const { ctx, pages } = makeCtx({
			last_edited_time: '2026-12-05T12:00:00.000Z',
		});
		const res: any = await NotionWebhooks.pageCreated.handler(
			ctx,
			req(event('page.created')),
		);

		expect(res.success).toBe(true);
		expect(pages.upsertByEntityId).not.toHaveBeenCalled();
	});

	it('answers 500 when the page fetch fails so Notion redelivers', async () => {
		fetchPage.mockRejectedValue(new Error('rate_limited'));
		const { ctx } = makeCtx();
		const res: any = await NotionWebhooks.pageCreated.handler(
			ctx,
			req(event('page.created')),
		);

		expect(res).toMatchObject({ success: false, statusCode: 500 });
	});

	it('answers 500 when the save fails', async () => {
		fetchPage.mockResolvedValue(livePage('2026-12-05T23:55:00.000Z'));
		const { ctx, pages } = makeCtx();
		pages.upsertByEntityId.mockRejectedValue(new Error('db down'));
		const res: any = await NotionWebhooks.pageCreated.handler(
			ctx,
			req(event('page.created')),
		);

		expect(res).toMatchObject({ success: false, statusCode: 500 });
	});

	it('rejects an unsigned, unverified request', async () => {
		const { ctx } = makeCtx();
		const res: any = await NotionWebhooks.pageCreated.handler(ctx, {
			...req(event('page.created')),
			hubVerified: undefined,
		});
		expect(res).toMatchObject({ success: false, statusCode: 401 });
	});
});

describe('notion page webhooks through webhook binding', () => {
	const e = event('page.created');
	const raw = JSON.stringify(e);
	const signed = {
		payload: e,
		body: e,
		rawBody: raw,
		headers: {
			'x-notion-signature': `sha256=${createHmac('sha256', 'sig-secret').update(raw).digest('hex')}`,
		},
	};

	async function deliver(request: unknown, signature: string | null) {
		const plugin = notion({ authType: 'api_key' });
		const pages = {
			findByEntityId: jest.fn(async () => null),
			upsertByEntityId: jest.fn(async () => ({ id: 'row-1' })),
			deleteByEntityId: jest.fn(async () => true),
		};
		const tree: Record<string, any> = {};
		bindWebhooksRecursively({
			webhooks: { pageCreated: NotionWebhooks.pageCreated },
			hooks: undefined,
			ctx: {
				options: plugin.options,
				authType: 'api_key',
				keys: {
					get_api_key: async () => 'api-token',
					get_webhook_signature: async () => signature,
				},
				database: {},
				db: { pages },
			},
			webhooksTree: tree,
			keyBuilder: plugin.keyBuilder as any,
		});
		fetchPage.mockResolvedValue(livePage('2026-12-05T23:55:00.000Z'));
		return tree.pageCreated.handler(request);
	}

	it('fetches the page with the API credential, not the signing secret', async () => {
		const res: any = await deliver(signed, 'sig-secret');
		expect(res.success).toBe(true);
		expect(fetchPage).toHaveBeenCalledWith(
			`v1/pages/${e.entity.id}`,
			'api-token',
		);
	});

	it('fetches the page with the API credential on a hub-verified delivery', async () => {
		const res: any = await deliver({ ...signed, hubVerified: true }, null);
		expect(res.success).toBe(true);
		expect(fetchPage).toHaveBeenCalledWith(
			`v1/pages/${e.entity.id}`,
			'api-token',
		);
	});

	it('logs ids only, never the workspace name or people', async () => {
		(logEventFromContext as jest.Mock).mockClear();
		await deliver({ ...signed, hubVerified: true }, null);
		const logged = (logEventFromContext as jest.Mock).mock.calls[0]![2];
		expect(logged).toEqual({
			id: e.id,
			type: e.type,
			timestamp: e.timestamp,
			workspace_id: e.workspace_id,
			entity_id: e.entity.id,
			entity_type: e.entity.type,
		});
	});
});
