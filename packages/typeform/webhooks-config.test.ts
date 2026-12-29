/**
 * `webhooksConfig` endpoint tests.
 *
 * The delete handler must remove every local `webhookConfigs` row that matches
 * the tag and form, not just the first one. Rows are keyed by `entity_id` (the
 * webhook's own id), while `search()` returns rows in no guaranteed order, so a
 * stale duplicate can sort ahead of the live row. The handler must also encode
 * the tag in the request path: the shared request layer only encodes
 * `{placeholder}` params, and Typeform does not restrict tag characters.
 *
 * Network access is mocked, so this runs in CI.
 */
import { logEventFromContext } from 'corsair/core';
import {
	createOrUpdate,
	deleteWebhookConfig,
	get,
	list,
} from './endpoints/webhooks-config';

/**
 * Bare mock (no `requireActual`): the tests only need `logEventFromContext`,
 * and stubbing the module outright keeps the suite independent of how much of
 * `corsair/core` loads at test time.
 */
jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn(async () => undefined),
}));

const mockLogEvent = logEventFromContext as jest.MockedFunction<
	typeof logEventFromContext
>;

type Ctx = Parameters<typeof deleteWebhookConfig>[0];

type StoredWebhookRow = {
	id: string;
	entity_id: string;
	entity_type: string;
	account_id: string;
	version: string;
	created_at: Date;
	updated_at: Date;
	data: { id: string; tag: string; form_id: string };
};

const makeRow = (
	entityId = 'wh_abc123',
	rowId = '8f3d1c2a-0000-4000-8000-000000000001',
): StoredWebhookRow => ({
	id: rowId,
	entity_id: entityId,
	entity_type: 'webhookConfigs',
	account_id: 'acct_1',
	version: '1',
	created_at: new Date(0),
	updated_at: new Date(0),
	data: { id: entityId, tag: 'orders', form_id: 'frm1' },
});

/**
 * A store whose `search` returns real `CorsairEntity` rows: the internal UUID
 * and the entity key are different values, which is what the delete bug turned
 * on.
 */
function makeCtx(rows: StoredWebhookRow[] = [makeRow()]) {
	const webhookConfigs = {
		search: jest.fn(async () => rows),
		deleteByEntityId: jest.fn(async () => true),
	};

	// Partial ctx is intentional: these handlers only touch key, options and
	// db.webhookConfigs, so a full CorsairContext is unnecessary here.
	const ctx = {
		key: 'test-typeform-token',
		options: { accountId: 'acct_1' },
		db: { webhookConfigs },
	} as unknown as Ctx;

	return { ctx, webhookConfigs };
}

let lastUrl = '';
let lastMethod = '';

beforeEach(() => {
	mockLogEvent.mockClear();
	lastUrl = '';
	lastMethod = '';
	// Minimal Response stub: the client only reads ok/status/url/headers and
	// json()/text(), so a full Response object is unnecessary.
	global.fetch = (async (url: unknown, init?: RequestInit) => {
		lastUrl = String(url);
		lastMethod = init?.method ?? 'GET';
		return {
			ok: true,
			status: 200,
			statusText: 'OK',
			url: String(url),
			headers: new Headers({ 'Content-Type': 'application/json' }),
			json: async () => ({}),
			text: async () => '{}',
		};
	}) as unknown as typeof global.fetch;
});

afterEach(() => {
	jest.restoreAllMocks();
});

it('deletes the local row by the entity key, not the internal UUID', async () => {
	const { ctx, webhookConfigs } = makeCtx();

	await deleteWebhookConfig(ctx, { form_id: 'frm1', tag: 'orders' });

	expect(lastMethod).toBe('DELETE');
	expect(lastUrl).toContain('/forms/frm1/webhooks/orders');
	expect(webhookConfigs.deleteByEntityId).toHaveBeenCalledTimes(1);
	expect(webhookConfigs.deleteByEntityId).toHaveBeenCalledWith('wh_abc123');
	// The UUID is the value the store cannot match on; keep it out of the call
	// so a regression that reintroduces `existing[0]?.id` fails here.
	expect(webhookConfigs.deleteByEntityId).not.toHaveBeenCalledWith(
		'8f3d1c2a-0000-4000-8000-000000000001',
	);
});

it('still deletes when the pre-fetch finds the row by tag and form', async () => {
	const { ctx, webhookConfigs } = makeCtx();

	await deleteWebhookConfig(ctx, { form_id: 'frm1', tag: 'orders' });

	expect(webhookConfigs.search).toHaveBeenCalledWith({
		data: { tag: 'orders', form_id: 'frm1' },
	});
	expect(mockLogEvent).toHaveBeenCalledWith(
		ctx,
		'typeform.webhooksConfig.delete',
		{ form_id: 'frm1', tag: 'orders' },
		'completed',
	);
});

it('deletes every matching local row, not just the first', async () => {
	const staleRow = makeRow('wh_stale', 'uuid-stale');
	const liveRow = makeRow('wh_live', 'uuid-live');
	const { ctx, webhookConfigs } = makeCtx([staleRow, liveRow]);

	await deleteWebhookConfig(ctx, { form_id: 'frm1', tag: 'orders' });

	expect(webhookConfigs.deleteByEntityId).toHaveBeenCalledTimes(2);
	expect(webhookConfigs.deleteByEntityId).toHaveBeenNthCalledWith(
		1,
		'wh_stale',
	);
	expect(webhookConfigs.deleteByEntityId).toHaveBeenNthCalledWith(2, 'wh_live');
});

it('continues cleanup without logging database details when one delete fails', async () => {
	const { ctx, webhookConfigs } = makeCtx([
		makeRow('wh_stale'),
		makeRow('wh_live'),
	]);
	webhookConfigs.deleteByEntityId.mockRejectedValueOnce(
		new Error('private query'),
	);
	const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
	await deleteWebhookConfig(ctx, { form_id: 'frm1', tag: 'orders' });
	expect(webhookConfigs.deleteByEntityId).toHaveBeenNthCalledWith(2, 'wh_live');
	expect(warn.mock.calls).toEqual([
		['Failed to delete webhook config from database.'],
	]);
});

it('warns when a matching local row is already gone', async () => {
	const { ctx, webhookConfigs } = makeCtx();
	webhookConfigs.deleteByEntityId.mockResolvedValueOnce(false);
	const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);

	await deleteWebhookConfig(ctx, { form_id: 'frm1', tag: 'orders' });

	expect(warn).toHaveBeenCalledWith(
		expect.stringContaining('webhook config was not found'),
	);
});

it('keeps every local row when the remote delete fails', async () => {
	const { ctx, webhookConfigs } = makeCtx([
		makeRow('wh_stale'),
		makeRow('wh_live'),
	]);
	global.fetch = (async () => ({
		ok: false,
		status: 403,
		statusText: 'Forbidden',
		url: 'https://api.typeform.com/forms/frm1/webhooks/orders',
		headers: new Headers({ 'Content-Type': 'application/json' }),
		json: async () => ({
			code: 'AUTHENTICATION_FAILED',
			description: 'Authentication failed',
		}),
		text: async () => '{}',
	})) as unknown as typeof global.fetch;

	await expect(
		deleteWebhookConfig(ctx, { form_id: 'frm1', tag: 'orders' }),
	).rejects.toThrow('Forbidden');

	// The local rows mirror the remote webhook, so they may only be removed
	// after Typeform confirms the DELETE. A failed call must leave them intact.
	expect(webhookConfigs.deleteByEntityId).not.toHaveBeenCalled();
	expect(mockLogEvent).not.toHaveBeenCalledWith(
		ctx,
		'typeform.webhooksConfig.delete',
		expect.anything(),
		'completed',
	);
});

it('warns when the local lookup fails but still deletes remotely', async () => {
	const { ctx, webhookConfigs } = makeCtx();
	const lookupError = new Error('db unavailable');
	webhookConfigs.search.mockRejectedValueOnce(lookupError);
	const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);

	await deleteWebhookConfig(ctx, { form_id: 'frm1', tag: 'orders' });

	expect(lastMethod).toBe('DELETE');
	expect(webhookConfigs.deleteByEntityId).not.toHaveBeenCalled();
	expect(warn).toHaveBeenCalledWith(
		'Failed to look up webhook config in database.',
	);
});

it('encodes the form id in the list path', async () => {
	const { ctx } = makeCtx();

	await list(ctx, { form_id: 'frm/1' });

	expect(lastMethod).toBe('GET');
	expect(lastUrl).toContain('/forms/frm%2F1/webhooks');
});

it('encodes the tag in the get path', async () => {
	const { ctx } = makeCtx();

	await get(ctx, { form_id: 'frm1', tag: 'orders/eu #1' });

	expect(lastMethod).toBe('GET');
	expect(lastUrl).toContain('/forms/frm1/webhooks/orders%2Feu%20%231');
});

it('encodes the tag in the createOrUpdate path', async () => {
	const { ctx } = makeCtx();

	await createOrUpdate(ctx, {
		form_id: 'frm1',
		tag: 'orders/eu #1',
		url: 'https://example.com/hook',
	});

	expect(lastMethod).toBe('PUT');
	expect(lastUrl).toContain('/forms/frm1/webhooks/orders%2Feu%20%231');
});

it('encodes the delete path while searching by the raw tag', async () => {
	const { ctx, webhookConfigs } = makeCtx();

	await deleteWebhookConfig(ctx, { form_id: 'frm1', tag: 'orders/eu #1' });

	expect(lastMethod).toBe('DELETE');
	expect(lastUrl).toContain('/forms/frm1/webhooks/orders%2Feu%20%231');
	expect(webhookConfigs.search).toHaveBeenCalledWith({
		data: { tag: 'orders/eu #1', form_id: 'frm1' },
	});
});
