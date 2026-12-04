import { MailblusterSchema } from './schema';
import { LeadEntity, OrderEntity } from './schema/database';

describe('MailblusterSchema', () => {
	it('keeps one table per resource', () => {
		expect(Object.keys(MailblusterSchema.entities).sort()).toEqual([
			'fields',
			'leads',
			'orders',
			'products',
		]);
	});

	it('stores no lead email or name', () => {
		const row = LeadEntity.parse({
			id: '1',
			subscribed: true,
			email: 'person@example.com',
			firstName: 'Person',
		} as never);
		expect(row).toEqual({ id: '1', subscribed: true });
	});

	it('needs an id', () => {
		expect(OrderEntity.safeParse({ currency: 'USD' }).success).toBe(false);
	});
});
