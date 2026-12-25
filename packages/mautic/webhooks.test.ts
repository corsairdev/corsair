import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { mautic } from './index';
import { webhookContract } from './webhooks';

const secret = 'mySuperWebhookSecretKey';
// PHP's json_encode, which Mautic signs, writes slashes as \/ and accents as \u.
const rawBody =
	'{"mautic.lead_post_save_new":[{"contact":{"id":47,"fields":{"all":{"email":"alex@example.org","website":"https:\\/\\/example.org","city":"M\\u00fcnchen"}}},"timestamp":"2026-11-04T12:00:00+00:00"}],"mautic.form_on_submit":[{"submission":{"id":2,"form":{"id":9},"lead":{"id":47}},"timestamp":"2026-11-04T12:00:01+00:00"}]}';
// Made with `openssl dgst -sha256 -hmac ... -binary | base64`, not with our code.
const SIGNATURE = 'Mzpji/gfc7RJjrePx1R9BfraW5neuRR2U7fInFi6/gs=';
const request = (body: string, signature: string) => ({
	headers: {
		'Webhook-Signature': signature,
		'X-Origin-Base-URL': 'https://mautic.example.com',
	},
	rawBody: body,
	url: 'https://example.org/hook',
	query: {},
});
const sign = (body: string) =>
	createHmac('sha256', secret).update(body).digest('base64');

it('accepts what Mautic signs and refuses anything else', async () => {
	const real = request(rawBody, SIGNATURE);
	expect(await webhookContract.verify(real, secret)).toBe(true);
	expect(await webhookContract.verify(real, 'other')).toBe(false);
	expect(await webhookContract.verify(real, '')).toBe(false);
	expect(
		await webhookContract.verify(
			request(rawBody.replace('47', '48'), SIGNATURE),
			secret,
		),
	).toBe(false);
	expect(webhookContract.eventName(real)).toBe('contact.identified');
	expect(
		webhookContract.eventName(request('{"mautic.new_thing":[{}]}', '')),
	).toBeNull();
});

it.each([
	[
		'contact.pointsChanged',
		'mautic.lead_points_change',
		{ contact: { id: 4 }, points: { old_points: 1, new_points: 6 } },
		{ contactId: 4, oldPoints: 1, newPoints: 6 },
	],
	[
		'contact.deleted',
		'mautic.lead_post_delete',
		{ id: 4, contact: { id: null } },
		{ contactId: 4 },
	],
	[
		'contact.subscriptionChanged',
		'mautic.lead_channel_subscription_changed',
		{
			contact: { id: 4 },
			channel: 'email',
			old_status: 'contactable',
			new_status: 'manual',
		},
		{ contactId: 4, channel: 'email', newStatus: 'manual' },
	],
	[
		'contact.segmentChanged',
		'mautic.lead_list_change',
		{ contact: { id: 4 }, segment: { id: 3 }, action: 'removed' },
		{ contactId: 4, segmentId: 3, change: 'removed' },
	],
	[
		'contact.companyChanged',
		'mautic.lead_company_change',
		{ added: true, contact: { id: 4 }, company: { id: 1 } },
		{ contactId: 4, companyId: 1, change: 'added' },
	],
	[
		'company.deleted',
		'mautic.company_post_delete',
		{ id: 1, company: { id: null } },
		{ companyId: 1 },
	],
	[
		'email.opened',
		'mautic.email_on_open',
		{ stat: { email: { id: 7 }, lead: { id: 4 } } },
		{ emailId: 7, contactId: 4 },
	],
	[
		'page.visited',
		'mautic.page_on_hit',
		{ hit: { id: 8, lead: { id: 4 }, page: { id: 6 } } },
		{ visitId: 8, pageId: 6, contactId: 4 },
	],
	[
		'sms.sent',
		'mautic.sms_on_send',
		{ smsId: 2, contact: { id: 4 } },
		{ smsId: 2, contactId: 4 },
	],
])('names %s and hands over its IDs', async (path, trigger, row, ids) => {
	const [group = '', action = ''] = path.split('.');
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			mautic({
				webhookSecret: secret,
				webhookHooks: { [group]: { [action]: { after } } },
			}),
		],
	});
	const body = JSON.stringify({ [trigger]: [row] });
	await processWebhook(app, request(body, sign(body)).headers, body);
	expect(after.mock.calls[0]?.[1]).toMatchObject({
		data: { event: trigger, items: [{ event: trigger, ...ids }] },
	});
});

it('passes on every queued event, without contact details', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			mautic({
				webhookSecret: secret,
				webhookHooks: { contact: { identified: { after } } },
			}),
		],
	});
	await processWebhook(app, request(rawBody, SIGNATURE).headers, rawBody);
	const { data } = after.mock.calls[0]![1];
	expect(data.items).toEqual([
		expect.objectContaining({ contactId: 47 }),
		expect.objectContaining({ submissionId: 2, formId: 9, contactId: 47 }),
	]);
	expect(JSON.stringify(data)).not.toContain('alex@example.org');
});

describe('setting itself up', () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	const ctx = {
		key: JSON.stringify({
			server: 'https://mautic.example.com',
			authorization: 'Bearer fixture',
		}),
	};
	const target = 'https://example.org/hook';
	let hooks: Record<string, { id: number; name: string; secret?: string }>;
	beforeEach(() => {
		hooks = { 1: { id: 1, name: 'CRM' } };
		let next = 2;
		mock.mockReset().mockImplementation(async (input, init) => {
			const { pathname } = new URL(String(input));
			const id = Number(pathname.split('/')[3]);
			if (init?.method === 'GET')
				return Response.json({
					total: Object.keys(hooks).length,
					hooks,
				});
			if (init?.method === 'DELETE') {
				if (!hooks[id])
					return Response.json({ errors: [{ code: 404 }] }, { status: 404 });
				delete hooks[id];
				return Response.json({ hook: { id: null } });
			}
			const body = JSON.parse(String(init?.body));
			const key = init?.method === 'POST' ? next++ : id;
			hooks[key] = { ...body, id: key };
			return Response.json({ hook: hooks[key] });
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});

	it('creates one webhook, repairs its secret, and moves to a new address', async () => {
		const setup = { target, secret: 'first', resource: '' };
		const current = await webhookContract.subscribe!(ctx, setup);
		expect(hooks[2]).toMatchObject({
			webhookUrl: target,
			secret: 'first',
			isPublished: true,
		});
		expect(JSON.stringify(hooks[2])).not.toContain('page_on_hit');
		expect(
			await webhookContract.subscribe!(ctx, {
				...setup,
				secret: 'second',
				current,
			}),
		).toEqual(current);
		expect(hooks[2]?.secret).toBe('second');
		const moved = await webhookContract.subscribe!(ctx, {
			...setup,
			target: target + '/new',
			current,
		});
		expect(moved).toEqual(current);
		expect(Object.keys(hooks)).toEqual(['1', '2']);
		expect(hooks[2]).toMatchObject({ webhookUrl: target + '/new' });
	});

	it('removes the stored webhook, even after someone renamed it', async () => {
		const current = await webhookContract.subscribe!(ctx, {
			target,
			secret: 'first',
			resource: '',
		});
		hooks[2]!.name = 'Renamed';
		// The same ID on another server is somebody else's webhook.
		const other = {
			key: JSON.stringify({ ...JSON.parse(ctx.key), server: 'https://b.test' }),
		};
		await webhookContract.unsubscribe!(other, { ...current, resource: '' });
		expect(Object.keys(hooks)).toEqual(['1', '2']);
		// Setup finds a renamed webhook by its ID and makes no second one.
		expect(
			await webhookContract.subscribe!(ctx, {
				target,
				secret: 'first',
				resource: '',
				current,
			}),
		).toEqual(current);
		expect(Object.keys(hooks)).toEqual(['1', '2']);
		hooks[2]!.name = 'Renamed';
		await webhookContract.unsubscribe!(ctx, { ...current, resource: '' });
		await webhookContract.unsubscribe!(ctx, { ...current, resource: '' });
		expect(Object.keys(hooks)).toEqual(['1']);
	});

	it('names a missing permission', async () => {
		mock
			.mockReset()
			.mockResolvedValue(
				Response.json({ errors: [{ code: 403 }] }, { status: 403 }),
			);
		await expect(
			webhookContract.subscribe!(ctx, { target, secret: 's', resource: '' }),
		).rejects.toMatchObject({ code: 'missing_scope' });
	});
});
