import { createHash, createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { karbon } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('checks the documented signature before running hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			karbon({
				webhookSecret: secret,
				webhookHooks: { contact: { changed: { after } } },
			}),
		],
	});

	const rawBody =
		'{"ResourcePermaKey":"kCsVf7svWQw","ResourceType":"Contact","ActionType":"Updated","Timestamp":"2024-08-01T21:54:36Z","Name":"private@example.org"}';
	const headers = {
		Signature: createHmac('sha256', secret).update(rawBody).digest('hex'),
	};
	const expected = {
		kind: 'Contact',
		id: 'kCsVf7svWQw',
		action: 'Updated',
		sentAt: '2024-08-01T21:54:36Z',
	};

	const req = { headers, rawBody, query: {}, url: 'https://example.org/hook' };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(await contract.verify(req, 'wrong')).toBe(false);
	expect(contract.eventName(req)).toBe('contact.changed');
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]![1]).toMatchObject({ data: expected });
	expect(JSON.stringify(after.mock.calls[0]![1].data)).not.toContain(
		'private@example.org',
	);
});
it("accepts Karbon's own signed example", async () => {
	// https://developers.karbonhq.com/release-notes/2024-08-12.md
	const req = {
		headers: {
			Signature:
				'8c42dd0e4779a2e8a56d3b8ef962238ca26f95ddc2d9abb0e76f04991a3442f3',
		},
		rawBody:
			'{"ResourcePermaKey":"kCsVf7svWQw","ResourceType":"Contact","ActionType":"Updated","Timestamp":"2024-08-01T21:54:36Z"}',
		query: {},
		url: 'https://example.org',
	};
	expect(await contract.verify(req, 'example_1234-ABCD')).toBe(true);
	expect(await contract.verify(req, 'example_1234-ABCE')).toBe(false);
	expect(
		await contract.verify(
			{ ...req, rawBody: req.rawBody + ' ' },
			'example_1234-ABCD',
		),
	).toBe(false);
	expect(
		await contract.verify({ ...req, headers: {} }, 'example_1234-ABCD'),
	).toBe(false);
	expect(contract.eventName(req)).toBe('contact.changed');
});
it('names events in both spellings and leaves other bodies alone', () => {
	const name = (body: object) =>
		contract.eventName({
			headers: {},
			rawBody: JSON.stringify(body),
			query: {},
			url: 'https://example.org',
		});
	expect(
		name({
			ResourcePermaKey: 'a',
			ResourceType: 'Work',
			ActionType: 'Updated',
			TimeStamp: '2026-03-31T14:22:00Z',
		}),
	).toBe('workItem.changed');
	expect(
		name({
			ResourcePermaKey: 'a',
			ResourceType: 'Invoice',
			ActionType: 'Paid',
		}),
	).toBe('invoice.changed');
	expect(
		name({
			BatchId: 'b',
			Count: 1,
			Events: [{ ResourcePermaKey: 'a', ResourceType: 'WorkItem' }],
		}),
	).toBeNull();
	expect(
		name({ ResourcePermaKey: 'a', ResourceType: 'constructor' }),
	).toBeNull();
	expect(name({ action: 'opened' })).toBeNull();
});
describe('webhook setup', () => {
	const key = JSON.stringify({ key: 'fixture', accessKey: 'fixture-access' });
	const target = 'https://hub.example.org/hook?c=1';
	const all = [
		'Contact',
		'CustomField',
		'Work',
		'Note',
		'User',
		'Invoice',
		'EstimateSummary',
	];
	const req = { target, secret: 's'.repeat(32), resource: '' };
	const id = (url: string) =>
		'Multi:' + createHash('sha256').update(url).digest('hex').slice(0, 24);
	const run = (...replies: Response[]) => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValue(new Error('unexpected request'));
		for (const r of replies) mock.mockResolvedValueOnce(r);
		return mock;
	};
	const calls = (mock: ReturnType<typeof run>) =>
		mock.mock.calls.map(
			([url, init]) => init?.method + ' ' + new URL(String(url)).pathname,
		);
	const none = () =>
		Response.json({ error: { code: '4002' } }, { status: 404 });
	const M = '/v3/WebhookSubscriptions';
	afterEach(() => {
		jest.restoreAllMocks();
	});
	it('makes one webhook for every type, signed with the given secret', async () => {
		const mock = run(
			none(),
			Response.json(
				{ TargetUrl: target, WebhookType: 'Multi', WebhookTypes: all },
				{ status: 201 },
			),
		);
		expect(await contract.subscribe!({ key }, req)).toEqual({
			vendorId: id(target),
		});
		expect(calls(mock)).toEqual(['GET ' + M + '/Multi', 'POST ' + M]);
		expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
			TargetUrl: target,
			WebhookTypes: all,
			SigningKey: req.secret,
		});
	});
	it('keeps a working webhook and adds only the missing types', async () => {
		const saved = { ...req, current: { vendorId: id(target) } };
		let mock = run(Response.json({ TargetUrl: target, WebhookTypes: all }));
		expect(await contract.subscribe!({ key }, saved)).toEqual({
			vendorId: id(target),
		});
		expect(calls(mock)).toEqual(['GET ' + M + '/Multi']);
		jest.restoreAllMocks();
		mock = run(
			Response.json({ TargetUrl: target, WebhookTypes: ['Contact'] }),
			new Response(null, { status: 204 }),
		);
		await contract.subscribe!({ key }, saved);
		expect(calls(mock)).toEqual([
			'GET ' + M + '/Multi',
			'PATCH ' + M + '/Multi',
		]);
		expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
			WebhookTypes: all,
		});
	});
	it('replaces its own webhook after a failed try or a new address', async () => {
		for (const [found, current] of [
			[target, undefined],
			[
				'https://old.example.org/hook',
				{ vendorId: id('https://old.example.org/hook') },
			],
		] as const) {
			const mock = run(
				Response.json({ TargetUrl: found, WebhookTypes: all }),
				new Response(null, { status: 204 }),
				Response.json({ TargetUrl: target }, { status: 201 }),
			);
			await contract.subscribe!({ key }, { ...req, current });
			expect(calls(mock)).toEqual([
				'GET ' + M + '/Multi',
				'DELETE ' + M + '/Multi',
				'POST ' + M,
			]);
			jest.restoreAllMocks();
		}
	});
	it("does not touch another tool's webhook", async () => {
		const mock = run(
			Response.json({
				TargetUrl: 'https://other.example.org',
				WebhookTypes: ['Work'],
			}),
		);
		await expect(contract.subscribe!({ key }, req)).rejects.toMatchObject({
			code: 'limit',
		});
		expect(mock).toHaveBeenCalledTimes(1);
	});
	it('removes only its own webhook', async () => {
		const own = { vendorId: id(target), resource: '' };
		let mock = run(
			Response.json({ TargetUrl: target }),
			new Response(null, { status: 204 }),
		);
		await contract.unsubscribe!({ key }, own);
		expect(calls(mock)).toEqual([
			'GET ' + M + '/Multi',
			'DELETE ' + M + '/Multi',
		]);
		for (const answer of [
			none(),
			Response.json({ TargetUrl: 'https://other.example.org' }),
		]) {
			jest.restoreAllMocks();
			mock = run(answer);
			await contract.unsubscribe!({ key }, own);
			expect(calls(mock)).toEqual(['GET ' + M + '/Multi']);
		}
		jest.restoreAllMocks();
		run(Response.json({}, { status: 500 }));
		await expect(contract.unsubscribe!({ key }, own)).rejects.toThrow();
	});
});

it('publishes the record a before hook receives, for every event', async () => {
	const bodies = [
		{
			ResourcePermaKey: '34yxkY51knn7',
			ResourceType: 'Contact',
			ActionType: 'Updated',
			Timestamp: '2026-04-08T23:41:07Z',
		},
		{
			ResourcePermaKey: 'ZGNmtYyLm4z',
			ResourceType: 'CustomFieldValue',
			ActionType: 'Updated',
			Timestamp: '2026-04-08T23:52:18Z',
			ClientKey: '4f4gnvcDT2yQ',
			ClientType: 'Organization',
		},
		{
			ResourcePermaKey: '3lHtWNMVcTVQ',
			ResourceType: 'Estimate',
			ActionType: 'Updated',
			Timestamp: '2026-04-09T00:07:31Z',
		},
		{
			ResourcePermaKey: '9vTpQw2LmZ4c',
			ResourceType: 'Invoice',
			ActionType: 'Paid',
			Timestamp: '2026-04-14T03:22:47Z',
		},
		{
			ResourcePermaKey: 'Tz3lJgXMPdy',
			ResourceType: 'Note',
			ActionType: 'Inserted',
			Timestamp: '2026-04-08T22:47:19Z',
		},
		{
			ResourcePermaKey: '8mBvR2kTqW5n',
			ResourceType: 'NoteComment',
			ActionType: 'Inserted',
			Timestamp: '2026-04-08T23:02:51Z',
			ParentEntityType: 'Note',
			ParentEntityKey: 'Tz3lJgXMPdy',
		},
		{
			ResourcePermaKey: '5HwPz8KdYt3R',
			ResourceType: 'User',
			ActionType: 'InviteAccepted',
			Timestamp: '2026-04-09T00:32:51Z',
		},
		{
			ResourcePermaKey: '3lHtWNMVcTVQ',
			ResourceType: 'WorkItem',
			ActionType: 'Updated',
			Timestamp: '2026-04-10T05:30:14Z',
		},
		{
			ResourcePermaKey: '34yxkY51knn7',
			ResourceType: 'Organization',
			ActionType: 'Updated',
			Timestamp: '2026-04-08T23:41:07Z',
		},
		{
			ResourcePermaKey: '34yxkY51knn7',
			ResourceType: 'ClientGroup',
			ActionType: 'Updated',
			Timestamp: '2026-04-08T23:41:07Z',
		},
	];
	const seen = new Set<string>();
	for (const body of bodies) {
		const rawBody = JSON.stringify(body);
		const path = contract.eventName({
			headers: {},
			rawBody,
			query: {},
			url: 'https://example.org',
		})!;
		const [group, action] = path.split('.');
		const before = jest.fn(async (ctx, args) => ({ ctx, args }));
		const app = createCorsair({
			plugins: [
				karbon({
					webhookSecret: secret,
					webhookHooks: { [group!]: { [action!]: { before } } },
				}),
			],
		});
		const { response } = await processWebhook(
			app,
			{ Signature: createHmac('sha256', secret).update(rawBody).digest('hex') },
			rawBody,
		);
		expect(response).toMatchObject({ success: true });
		const { payload } = before.mock.calls[0]![1];
		expect(webhookSchemas[path]!.payload.parse(payload)).toEqual(payload);
		seen.add(path);
	}
	expect([...seen].sort()).toEqual(Object.keys(webhookSchemas).sort());
});
