import { SendfoxSchema } from './schema';
import { CampaignEntity } from './schema/database';

describe('SendfoxSchema', () => {
	it('keeps a table per stored resource and none for contacts', () => {
		expect(Object.keys(SendfoxSchema.entities).sort()).toEqual([
			'automations',
			'campaigns',
			'contactTags',
			'fields',
			'forms',
			'lists',
		]);
	});

	it('stores campaign metadata without its HTML', () => {
		expect(
			CampaignEntity.parse({ id: '7', title: 'Nov', html: '<p>body</p>' }),
		).toEqual({ id: '7', title: 'Nov' });
		expect(CampaignEntity.safeParse({ title: 'no id' }).success).toBe(false);
	});
});
