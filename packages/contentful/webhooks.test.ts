import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { contentful } from './index';

const secret = randomBytes(32).toString('hex');
const contract = contentful().webhookContract!;
const url = 'https://example.org/hooks/contentful';
function signed(name: string) {
	const rawBody = JSON.stringify({
		sys: {
			id: 'sample',
			type: name.split('.')[1],
			space: { sys: { id: 'demo' } },
		},
		fields: { title: 'sensitive' },
	});
	const stamp = String(Date.now());
	const names =
		'x-contentful-signed-headers,x-contentful-timestamp,x-contentful-topic';
	const canonical =
		'POST\n/hooks/contentful\nx-contentful-signed-headers:' +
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
