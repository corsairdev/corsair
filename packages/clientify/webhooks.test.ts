import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { clientify } from './index';
import { webhookContract, webhookSchemas } from './webhooks';

// The delivery in Clientify's guide on webhooks, shortened, with the header that the
// guide sets as an example.
const secret = 'un-secreto-compartido';
const rawBody =
	'{"hook":{"id":412,"event":"contact.saved","target":"https://tu-servidor.com/clientify/hooks/"},"data":{"id":88123456,"owner":"comercial@tuempresa.com","first_name":"Marta","last_name":"Ruiz","emails":[{"email":"marta.ruiz@ejemplo.com","type":"work"}]}}';
const request = (body = rawBody, value: string | undefined = secret) => ({
	url: 'https://example.org/hook',
	query: {},
	rawBody: body,
	headers: value === undefined ? {} : { 'X-Clientify-Secret': value },
});
const mock = () => jest.spyOn(globalThis, 'fetch');

it("accepts the delivery in Clientify's guide and refuses anything else", () => {
	expect(webhookContract.verify(request(), secret)).toBe(true);
	expect(webhookContract.eventName(request())).toBe('contacts.saved');
	for (const bad of ['', 'other', secret + ' x', secret.slice(1)])
		expect(webhookContract.verify(request(rawBody, bad), secret)).toBe(false);
	expect(webhookContract.verify(request(), '')).toBe(false);
	expect(webhookContract.verify({ ...request(), headers: {} }, secret)).toBe(
		false,
	);
	for (const body of [
		'{"hook":{"event":"order.saved"},"data":{"id":1}}',
		'{"event":"contact.saved"}',
		'no json',
	])
		expect(webhookContract.eventName(request(body))).toBeNull();
});
const names: Record<string, string> = {
	'contacts.saved': 'contact.saved',
	'contacts.deleted': 'contact.deleted',
	'companies.saved': 'company.saved',
	'companies.deleted': 'company.deleted',
	'deals.saved': 'deal.saved',
	'deals.deleted': 'deal.deleted',
	'tasks.saved': 'task.saved',
	'tasks.deleted': 'task.deleted',
	'quotes.saved': 'budget.saved',
	'quotes.deleted': 'budget.deleted',
	'products.saved': 'product.saved',
	'products.deleted': 'product.deleted',
};
it('covers both events of the six webhooks', () => {
	expect(Object.keys(webhookSchemas).sort()).toEqual(Object.keys(names).sort());
});
it.each(Object.entries(names))(
	'gives %s the ID and nothing else',
	async (event, name) => {
		const [group = '', action = ''] = event.split('.');
		const before = jest.fn(async (ctx, args) => ({
			ctx,
			args,
			continue: true,
		}));
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				clientify({
					webhookSecret: secret,
					webhookHooks: { [group]: { [action]: { before, after } } },
				}),
			],
		});
		const sample = JSON.parse(rawBody);
		sample.hook.event = name;
		const body = JSON.stringify(sample);
		const { response } = await processWebhook(
			app,
			{ 'x-clientify-secret': secret },
			body,
		);
		expect(response).toMatchObject({ success: true });
		expect(after.mock.calls[0][1].data).toEqual({
			event: name,
			id: '88123456',
		});
		const { payload } = before.mock.calls[0]![1];
		// The key comes from the list above, which matches the schemas.
		expect(
			webhookSchemas[event as keyof typeof webhookSchemas].payload.parse(
				payload,
			),
		).toEqual(sample);
		// A forged delivery reaches neither hook.
		await processWebhook(app, { 'x-clientify-secret': 'forged' }, body);
		expect(before).toHaveBeenCalledTimes(1);
		expect(after).toHaveBeenCalledTimes(1);
	},
);

describe('setting itself up', () => {
	const target = 'https://hub.example.org/in/1';
	const ctx = { key: 'mock' };
	const all = [
		'contacts',
		'companies',
		'deals',
		'tasks',
		'budgets',
		'products',
	];
	const slots = (targets: Record<string, string> = {}) =>
		all.map((entity) => ({
			entity,
			target: targets[entity] ?? '',
			is_active: false,
			events: [],
		}));
	// Answers the list, then every change.
	const account = (targets?: Record<string, string>, fail?: string) =>
		mock().mockImplementation(async (url, init) => {
			const path = String(url).split('/v2/webhooks/')[1] ?? '';
			if (!path) return Response.json(slots(targets));
			if (init?.method === 'DELETE') return new Response(null, { status: 204 });
			if (path === fail)
				return Response.json({ detail: 'no' }, { status: 409 });
			return Response.json(
				{ entity: path.slice(0, -1), target, is_active: true, events: [] },
				{ status: 201 },
			);
		});
	const calls = (spy: ReturnType<typeof mock>) =>
		spy.mock.calls
			.slice(1)
			.map(
				([url, init]) =>
					init?.method + ' ' + String(url).split('/webhooks/')[1],
			);
	const subscribe = (current?: { vendorId: string }) =>
		webhookContract.subscribe(ctx, {
			target,
			secret,
			resource: '',
			events: [],
			current,
		} as never);

	it('takes the free webhooks and leaves the others alone', async () => {
		const spy = account({ deals: 'https://zapier.example.org/1' });
		const { vendorId } = await subscribe();
		expect(vendorId).toMatch(/^[0-9a-f]{16}$/);
		expect(calls(spy)).toEqual(
			['contacts', 'companies', 'tasks', 'budgets', 'products'].map(
				(e) => 'POST ' + e + '/',
			),
		);
		expect(JSON.parse(String(spy.mock.calls[1]![1]?.body))).toEqual({
			target,
			headers: { 'X-Clientify-Secret': secret },
		});
	});
	it('gives its own webhook the new secret', async () => {
		const others = Object.fromEntries(
			all.slice(1).map((e) => [e, 'https://other.example.org']),
		);
		const spy = account({ ...others, contacts: target });
		await subscribe();
		expect(calls(spy)).toEqual(['DELETE contacts/', 'POST contacts/']);
	});
	it('leaves its own webhooks alone when they are only checked again', async () => {
		const spy = account({
			contacts: target,
			deals: 'https://other.example.org',
		});
		const { vendorId } = await subscribe();
		spy.mockClear();
		expect(await subscribe({ vendorId })).toEqual({ vendorId });
		expect(calls(spy).filter((x) => x.includes('contacts'))).toEqual([]);
	});
	it.each([true, false])(
		'sets a webhook again when the reply to clearing it got lost (cleared: %s)',
		async (cleared) => {
			const saved: Record<string, string> = Object.fromEntries(
				all.map((e) => [e, 'https://other.example.org']),
			);
			saved.contacts = target;
			let lost = false;
			const spy = mock().mockImplementation(async (url, init) => {
				const entity = (String(url).split('/v2/webhooks/')[1] ?? '').slice(
					0,
					-1,
				);
				if (!entity) return Response.json(slots(saved));
				if (init?.method === 'DELETE') {
					if (cleared) delete saved[entity];
					lost = true;
					throw new Error('private');
				}
				saved[entity] = target;
				return Response.json(
					{ entity, target, is_active: true, events: [] },
					{ status: 201 },
				);
			});
			await expect(subscribe()).rejects.toThrow('connection failed');
			expect(lost).toBe(true);
			expect(saved.contacts).toBe(target);
			expect(calls(spy).filter((x) => x.startsWith('POST'))).toEqual(
				cleared ? ['POST contacts/'] : [],
			);
		},
	);
	it('says so when every webhook is taken', async () => {
		const spy = account(
			Object.fromEntries(all.map((e) => [e, 'https://other.example.org'])),
		);
		await expect(subscribe()).rejects.toThrow('send to another address');
		expect(spy).toHaveBeenCalledTimes(1);
	});
	// Remembers what was set, as Clientify does. The named change is saved, and its reply is lost.
	const live = (targets: Record<string, string>, lost: string) => {
		const saved = { ...targets };
		let failed = false;
		return mock().mockImplementation(async (url, init) => {
			const entity = (String(url).split('/v2/webhooks/')[1] ?? '').slice(0, -1);
			if (!entity) return Response.json(slots(saved));
			if (init?.method === 'DELETE') {
				delete saved[entity];
				return new Response(null, { status: 204 });
			}
			if (entity !== lost || failed) saved[entity] = target;
			if (entity === lost && !failed) {
				failed = true;
				if (!targets[entity]) saved[entity] = target;
				throw new Error('private');
			}
			return Response.json(
				{ entity, target, is_active: true, events: [] },
				{ status: 201 },
			);
		});
	};
	it('takes back what it made when one fails, also the one whose reply got lost', async () => {
		const spy = live({ tasks: 'https://other.example.org' }, 'deals');
		await expect(subscribe()).rejects.toThrow('connection failed');
		expect(calls(spy).slice(-3)).toEqual([
			'DELETE contacts/',
			'DELETE companies/',
			'DELETE deals/',
		]);
	});
	it('keeps the webhooks that worked before when a new secret fails', async () => {
		const others = Object.fromEntries(
			all.slice(2).map((e) => [e, 'https://other.example.org']),
		);
		const spy = live(
			{ ...others, contacts: target, companies: target },
			'companies',
		);
		await expect(subscribe()).rejects.toThrow('connection failed');
		expect(calls(spy).filter((x) => x !== 'GET ')).toEqual([
			'DELETE contacts/',
			'POST contacts/',
			'DELETE companies/',
			'POST companies/',
			'POST companies/',
		]);
	});
	it('goes on when one of its webhooks is gone already', async () => {
		account();
		const { vendorId } = await subscribe();
		const spy = mock()
			.mockReset()
			.mockImplementation(async (_, init) =>
				init?.method === 'DELETE'
					? Response.json({ detail: 'Not found.' }, { status: 404 })
					: Response.json(slots({ contacts: target, deals: target })),
			);
		await webhookContract.unsubscribe(ctx, { vendorId, resource: '' });
		expect(calls(spy)).toEqual(['DELETE contacts/', 'DELETE deals/']);
	});
	it('removes only its own', async () => {
		account();
		const { vendorId } = await subscribe();
		const spy = account({
			contacts: target,
			deals: 'https://other.example.org',
		});
		spy.mockClear();
		await webhookContract.unsubscribe(ctx, { vendorId, resource: '' });
		expect(calls(spy)).toEqual(['DELETE contacts/']);
	});
});
