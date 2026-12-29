import {
	endpointMeta,
	endpointSchemas,
	endpoints,
	messages,
} from './endpoints';

type Id = keyof typeof endpointMeta;
// The ID picks one of several endpoint types, so the call is untyped.
const run = (id: Id, args: object) => {
	const [group, name] = id.split('.') as [string, string];
	const call = Reflect.get(Reflect.get(endpoints, group), name) as (
		ctx: { key: string },
		args: object,
	) => Promise<unknown>;
	return call({ key: 'k' }, args);
};
const account = {
	individualAccount: {
		primaryContact: { firstName: 'Ada', lastName: 'Lovelace' },
	},
};
afterEach(() => jest.restoreAllMocks());

it.each<[Id, object]>([
	[
		'accounts.create',
		{
			individualAccount: { ...account.individualAccount, sendTextOptIn: true },
		},
	],
	['memberships.calculateDates', { sendAutoRenewalEnabledEmail: true }],
	[
		'memberships.calculateFee',
		{ subMembers: [{ sendAcknowledgeEmail: true }] },
	],
	[
		'orders.calculate',
		{
			id: '12',
			orderDate: '2027-01-01',
			accountId: '12',
			donations: [{ id: '1', amount: 5, sendAcknowledgeEmail: true }],
		},
	],
	[
		'orders.listShippingMethod',
		{
			countryId: '12',
			zipCode: '10001',
			products: [{ productId: '3', sendAcknowledgeEmail: true }],
		},
	],
])('%s refuses to message a person, before any request', async (id, body) => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	// The schema takes the option, so only the check stops it.
	const parsed = endpointSchemas[id].input.safeParse({ body });
	expect(parsed.success ? [] : parsed.error.issues).toEqual([]);
	await expect(run(id, { body })).rejects.toThrow(/text or write to a person/);
	expect(fetch).not.toHaveBeenCalled();
	expect(endpointMeta[id].description).not.toMatch(/can (email|text)/);
});
it('reads only real send options', () => {
	expect(
		messages({ sendSystemEmail: false, sendAcknowledgeLetter: null }),
	).toBe(false);
	expect(messages({ sendTo: 'a@example.org', note: 'sendSystemEmail' })).toBe(
		false,
	);
	expect(messages({ items: [{ sendMatchedDonorEmail: 'true' }] })).toBe(true);
});
