import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { contentful } from './index';

const secret = randomBytes(32).toString('hex');
const contract = contentful().webhookContract!;
const url = 'https://example.org/hooks/contentful';
function signed(
	name: string,
	type = name.split('.')[1],
	path = '/hooks/contentful',
) {
	const rawBody = JSON.stringify({
		sys: {
			id: 'sample',
			type,
			space: { sys: { id: 'demo' } },
		},
		fields: { title: 'sensitive' },
	});
	const stamp = String(Date.now());
	const names =
		'x-contentful-signed-headers,x-contentful-timestamp,x-contentful-topic';
	const canonical =
		'POST\n' +
		path +
		'\nx-contentful-signed-headers:' +
		names +
		';x-contentful-timestamp:' +
		stamp +
		';x-contentful-topic:' +
		name +
		'\n' +
		rawBody;
	const headers = {
		'x-contentful-topic': name,
		'x-contentful-timestamp': stamp,
		'x-contentful-signed-headers': names,
		'x-contentful-signature': createHmac('sha256', secret)
			.update(canonical)
			.digest('hex'),
	};

	return { url, headers, rawBody, query: {} };
}
it.each(
	Object.entries({
		'ContentManagement.Entry.create': 'entries.created',
		'ContentManagement.Entry.save': 'entries.saved',
		'ContentManagement.Entry.publish': 'entries.published',
		'ContentManagement.Entry.unpublish': 'entries.unpublished',
		'ContentManagement.Entry.delete': 'entries.deleted',
		'ContentManagement.Entry.auto_save': 'entries.autoSaved',
		'ContentManagement.Entry.archive': 'entries.archived',
		'ContentManagement.Entry.unarchive': 'entries.unarchived',
		'ContentManagement.Asset.create': 'assets.created',
		'ContentManagement.Asset.save': 'assets.saved',
		'ContentManagement.Asset.publish': 'assets.published',
		'ContentManagement.Asset.unpublish': 'assets.unpublished',
		'ContentManagement.Asset.delete': 'assets.deleted',
		'ContentManagement.Asset.auto_save': 'assets.autoSaved',
		'ContentManagement.Asset.archive': 'assets.archived',
		'ContentManagement.Asset.unarchive': 'assets.unarchived',
		'ContentManagement.ContentType.create': 'contentTypes.created',
		'ContentManagement.ContentType.save': 'contentTypes.saved',
		'ContentManagement.ContentType.publish': 'contentTypes.published',
		'ContentManagement.ContentType.unpublish': 'contentTypes.unpublished',
		'ContentManagement.ContentType.delete': 'contentTypes.deleted',
	}),
)('authenticates and routes %s', async (name, path) => {
	const request = signed(name);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(path);
	expect(
		await contract.verify(
			{ ...request, rawBody: request.rawBody + ' ' },
			secret,
		),
	).toBe(false);
	expect(await contract.verify(request, '')).toBe(false);
	expect(await contract.verify(request, randomBytes(32).toString('hex'))).toBe(
		false,
	);
	const [group, action] = path.split('.');
	if (!group || !action) throw new Error('Bad event name');
	const after = jest.fn();
	const before = jest.fn((ctx, args) => ({ ctx, args }));
	const app = createCorsair({
		plugins: [
			contentful({
				webhookSecret: secret,
				webhookUrl: url,
				webhookHooks: { [group]: { [action]: { after, before } } },
			}),
		],
	});
	expect(
		contentful().pluginWebhookMatcher?.({
			headers: request.headers,
			body: request.rawBody,
		}),
	).toBe(true);
	const result = await processWebhook(
		app,
		request.headers,
		request.rawBody,
		undefined,
		{ plugin: 'contentful' },
	);
	expect(result).toMatchObject({
		plugin: 'contentful',
		action: path,
		response: { success: true },
	});
	expect(before).toHaveBeenCalledTimes(1);
	expect(JSON.stringify(before.mock.calls[0]?.[1].payload)).not.toContain(
		'sensitive',
	);
	expect(JSON.stringify(after.mock.calls[0]?.[1].data)).not.toContain(
		'sensitive',
	);
	await processWebhook(app, request.headers, request.rawBody + ' ', undefined, {
		plugin: 'contentful',
	});
	expect(before).toHaveBeenCalledTimes(1);
});

it('binds the signature to the destination path, event and signed time', async () => {
	const r = signed('ContentManagement.Entry.publish');
	expect(await contract.verify({ ...r, url: url + '/changed' }, secret)).toBe(
		false,
	);
	expect(
		await contract.verify(
			{
				...r,
				headers: {
					...r.headers,
					'x-contentful-topic': 'ContentManagement.Entry.delete',
				},
			},
			secret,
		),
	).toBe(false);
	expect(
		await contract.verify(
			{ ...r, headers: { ...r.headers, 'x-contentful-timestamp': '0' } },
			secret,
		),
	).toBe(false);
});

it.each([
	['Entry', 'entries.unpublished'],
	['Asset', 'assets.unpublished'],
])(
	'routes signed %s unpublish tombstones to direct and Hub consumers',
	async (kind, action) => {
		const topic = 'ContentManagement.' + kind + '.unpublish';
		const req = signed(topic, 'Deleted' + kind);
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(action);
		const app = createCorsair({
			plugins: [contentful({ webhookUrl: url, webhookSecret: secret })],
		});
		const result = await processWebhook(
			app,
			req.headers,
			req.rawBody,
			undefined,
			{ plugin: 'contentful' },
		);
		expect(result).toMatchObject({ action, response: { success: true } });
		const wrong = signed(
			topic,
			kind === 'Entry' ? 'DeletedAsset' : 'DeletedEntry',
		);
		expect(contract.eventName(wrong)).toBeNull();
		expect(await contract.verify(wrong, secret)).toBe(false);
	},
);
it('binds each direct delivery to the selected tenant URL even with a shared space secret', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'contentful', 'beta');
		const receivers = new Map([
			['default', url + '?tenantId=default'],
			['beta', url + '?tenantId=beta'],
		]);
		const before = jest.fn((ctx, args) => ({ ctx, args }));
		const app = createCorsair({
			plugins: [
				contentful({
					webhookSecret: secret,
					webhookUrl: (tenantId) => receivers.get(tenantId),
					webhookHooks: { entries: { published: { before } } },
				}),
			],
			multiTenancy: true,
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		const account = app.withTenant('beta').contentful;
		await account.keys.issue_new_dek();
		await account.keys.set_webhook_signature(secret);
		for (const tenantId of ['default', 'beta']) {
			// Contentful escapes the query, then encodes the entire path.
			const req = signed(
				'ContentManagement.Entry.publish',
				'Entry',
				'/hooks/contentful?tenantId%253D' + tenantId,
			);
			const deliver = (target: string) =>
				processWebhook(
					app,
					req.headers,
					req.rawBody,
					{ tenantId: target },
					{ plugin: 'contentful' },
				);
			expect(await deliver(tenantId)).toMatchObject({
				response: { success: true },
			});
			expect(
				await deliver(tenantId === 'beta' ? 'default' : 'beta'),
			).toMatchObject({ response: { success: false, statusCode: 401 } });
		}
		expect(before).toHaveBeenCalledTimes(2);
	} finally {
		cleanup();
	}
});
