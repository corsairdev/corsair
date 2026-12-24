import { endpointMeta, sendsMail } from './endpoints';

it('finds an email request anywhere in a calculation', () => {
	expect(sendsMail({ body: { sendSystemEmail: true } })).toBe(true);
	expect(
		sendsMail({
			body: { items: [{ membership: { sendAcknowledgeEmail: 'true' } }] },
		}),
	).toBe(true);
	expect(
		sendsMail({
			body: { sendSystemEmail: false, sendAcknowledgeLetter: null, note: 'x' },
		}),
	).toBe(false);
});
it('refuses to email a constituent from a read, before any request', async () => {
	const { endpoints } = await import('./endpoints');
	const fetch = jest.spyOn(globalThis, 'fetch');
	// Only the key is read before the refusal.
	const ctx = { key: 'k' } as unknown as Parameters<
		typeof endpoints.memberships.calculateFee
	>[0];
	const wire = require('./wire.json') as {
		id: string;
		args: { body: object };
	}[];
	for (const id of [
		'eventRegistrations.calculateEventRegistration',
		'memberships.calculateDates',
		'memberships.calculateFee',
		'orders.calculate',
		'orders.listShippingMethod',
	] as const) {
		const [group, name] = id.split('.') as [string, string];
		// The ID picks one of several endpoint types, so call it untyped.
		const run = Reflect.get(Reflect.get(endpoints, group), name) as (
			c: typeof ctx,
			args: unknown,
		) => Promise<unknown>;
		const { args } = wire.find((c) => c.id === id)!;
		const flag = id.startsWith('event')
			? 'sendSystemEmail'
			: 'sendAcknowledgeEmail';
		await expect(
			run(ctx, { ...args, body: { ...args.body, [flag]: true } }),
		).rejects.toThrow(
			// Orders take the options only inside their items.
			id.startsWith('orders') ? /email|input at body/ : /email/,
		);
		expect(endpointMeta[id].description).not.toMatch(/can email/);
	}
	expect(fetch).not.toHaveBeenCalled();
});
