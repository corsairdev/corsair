import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair, processWebhook } from 'corsair';
import { hyros } from './index';

const secret = 'ssk-244e8d359f67456cb9efac27913283fb';
const options = { key: 'fixture-key', webhookSecret: secret };
const plugin = hyros(options);
const contract = plugin.webhookContract!;
const now = () => Math.floor(Date.now() / 1000);
/** As https://api-docs.hyros.com says: lowercase hex HMAC-SHA256 of the time, a dot and the raw body. */
const signed = (body: object, by = secret, time = now()) => {
	const rawBody = JSON.stringify(body);
	const digest = createHmac('sha256', by)
		.update(`${time}.${rawBody}`)
		.digest('hex');
	return {
		rawBody,
		query: {},
		url: 'https://hooks.example.org/a',
		headers: {
			'Content-Type': 'application/json',
			'X-Hyros-Signature': `t=${time},v1=${digest}`,
			'X-Hyros-Hmac-Sha1': '5f3a2b1c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a',
		} as Record<string, string>,
	};
};
type Sent = {
	type: string;
	eventId: string;
	subscriptionId: string;
	timestamp: string;
	body: Record<string, never>;
};
// Every example of the webhook reference.
const examples: Record<string, Sent> = JSON.parse(
	readFileSync(join(__dirname, 'webhooks/examples.json'), 'utf8'),
);
const names: Record<string, string> = {
	'sale.attributed': 'sale.attributed',
	'sale.refunded': 'sale.refunded',
	'lead.opted.in': 'lead.optedIn',
	'lead.opted.in.first.time': 'lead.optedInFirstTime',
	'lead.origin.assigned': 'lead.originAssigned',
	'lead.stage.changed': 'lead.stageChanged',
	'lead.tag.added': 'lead.tagAdded',
	'lead.tag.removed': 'lead.tagRemoved',
	'call.attributed': 'call.attributed',
	'subscription.created': 'subscription.created',
	'subscription.status.changed': 'subscription.statusChanged',
};
const more: Record<string, object> = {
	'sale.attributed': {
		id: 'sle-6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b',
		orderId: 'a659f6a6ad024164851b0bfbf363c436',
		productId: 'pdt-2499a46c7806509b9c843ad8248bdfd2',
	},
	'lead.stage.changed': { fromStage: 'MQL', toStage: 'SQL' },
	'lead.tag.added': { tags: ['vip'] },
	'subscription.status.changed': {
		id: '7016953413',
		status: 'CANCELED',
		leadId: 'ld-7d793037a0760186574b0282f2f435e7',
	},
};

test('accepts what HYROS signs and nothing else', async () => {
	// The clock stands still, so the edges of the 5 minutes stay where they are.
	const clock = jest.spyOn(Date, 'now').mockReturnValue(1_784_730_000_000);
	const event = examples['sale.attributed']!;
	const good = signed(event);
	expect(await contract.verify(good, secret)).toBe(true);
	expect(
		await contract.verify(signed(event, secret, now() - 300), secret),
	).toBe(true);
	for (const bad of [
		signed(event, 'other'),
		signed(event, secret, now() - 301),
		signed(event, secret, now() + 301),
		{ ...good, rawBody: good.rawBody.replace('SALE', 'CALL') },
		{ ...good, rawBody: undefined },
		{ ...good, headers: {} },
		{
			...good,
			headers: {
				...good.headers,
				'x-hyros-signature': good.headers['X-Hyros-Signature']!,
			},
		},
		{
			...good,
			headers: {
				'X-Hyros-Signature': good.headers['X-Hyros-Signature']!.toUpperCase(),
			},
		},
	])
		expect(await contract.verify(bad as typeof good, secret)).toBe(false);
	expect(await contract.verify(good, ' ')).toBe(false);
	expect(
		contract.eventName(signed({ ...event, type: 'sale.unknown' })),
	).toBeNull();
	clock.mockRestore();
});

test.each(Object.keys(names))(
	'%s hands on ids without personal data',
	async (type) => {
		const event = examples[type]!;
		const action = names[type]!;
		const [group, verb] = action.split('.');
		const seen = jest.fn();
		const corsair = createCorsair({
			plugins: [
				hyros({
					...options,
					webhookHooks: {
						[group!]: {
							[verb!]: {
								before: (ctx: object, args: { payload: object }) => {
									seen(args.payload);
									return { ctx, args };
								},
							},
						},
					},
				}),
			],
		});
		const { headers, rawBody } = signed(event);
		expect(contract.eventName(signed(event))).toBe(action);
		expect(await processWebhook(corsair, headers, rawBody)).toMatchObject({
			plugin: 'hyros',
			action,
			response: { success: true },
		});
		const got = seen.mock.calls[0]![0];
		expect(got).toMatchObject({
			event: type,
			eventId: event.eventId,
			sentAt: event.timestamp,
			webhookId: event.subscriptionId,
			...more[type],
		});
		expect(JSON.stringify(got)).not.toMatch(
			/@gmail|@domain|@doe|15712253066|Jhon|0\.0\.0\.0/,
		);
		expect(
			plugin.webhookSchemas![action]!.payload!.safeParse(got).success,
		).toBe(true);
	},
);

describe('setup', () => {
	const target = 'https://hub.example/webhooks/a1?t=x';
	const ctx = { key: JSON.stringify({ key: 'setup' }) } as never;
	const mock = jest.spyOn(globalThis, 'fetch');
	let hooks: { externalId: string; targetUrl: string; eventTypes?: string[] }[];
	let sent: string[];
	let made: object;
	beforeEach(() => {
		sent = [];
		made = { externalId: 'new', secretKey: secret };
		hooks = [
			{ externalId: 'other', targetUrl: 'https://x.example' },
			{ externalId: 'old', targetUrl: target },
		];
		mock.mockReset().mockImplementation(async (address, init) => {
			const id = new URL(String(address)).pathname.split('/')[5];
			sent.push([init?.method, id].filter(Boolean).join(' '));
			if (init?.method === 'GET') return Response.json({ result: hooks });
			if (init?.method === 'POST') {
				const body = JSON.parse(String(init.body));
				hooks.push({ externalId: 'new', ...body });
				return Response.json({ result: { ...body, ...made } });
			}
			hooks = hooks.filter(({ externalId }) => externalId !== id);
			return Response.json({ result: 'OK' });
		});
	});
	afterAll(() => {
		mock.mockRestore();
	});
	const subscribe = () =>
		contract.subscribe!(ctx, {
			target,
			secret: 'from Hub',
			resource: '',
		} as never);

	test('makes a webhook first, then removes only its own old one', async () => {
		expect(await subscribe()).toEqual({ vendorId: `new ${target}`, secret });
		expect(sent).toEqual(['GET', 'POST', 'DELETE old']);
		expect(hooks.map(({ externalId }) => externalId)).toEqual(['other', 'new']);
		expect(hooks[1]!.eventTypes).toEqual(
			Object.keys(names).sort(
				(a, b) =>
					hooks[1]!.eventTypes!.indexOf(a) - hooks[1]!.eventTypes!.indexOf(b),
			),
		);
	});

	test('keeps the old one when no key comes back', async () => {
		made = {};
		await expect(subscribe()).rejects.toThrow();
		expect(sent).toEqual(['GET', 'POST']);
	});

	test('says when the key lacks the role', async () => {
		mock
			.mockReset()
			.mockResolvedValue(
				Response.json(
					{ result: 'ERROR', message: ['Forbidden, missing api key roles'] },
					{ status: 403 },
				),
			);
		await expect(subscribe()).rejects.toMatchObject({
			code: 'missing_scope',
			scope: undefined,
			message: expect.stringContaining('The HYROS API key lacks the roles'),
		});
	});

	test('removes a webhook only while it is at our address', async () => {
		const drop = (vendorId: string) =>
			contract.unsubscribe!(ctx, { vendorId } as never);
		await drop(`other ${target}`);
		await drop('old https://elsewhere.example');
		expect(sent).toEqual(['GET', 'GET']);
		await drop(`old ${target}`);
		expect(sent.at(-1)).toBe('DELETE old');
	});
});
