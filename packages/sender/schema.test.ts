import { SenderSchema } from './schema';
import { GroupEntity, SenderEntities } from './schema/database';

describe('SenderSchema', () => {
	it('keeps a table per stored resource and none for subscribers', () => {
		expect(Object.keys(SenderSchema.entities).sort()).toEqual([
			'campaigns',
			'fields',
			'groups',
			'segments',
			'transactionalCampaigns',
			'webhooks',
			'workflows',
		]);
		expect(Object.keys(SenderEntities)).not.toContain('subscribers');
	});

	it('accepts a record with extra or null fields', () => {
		const parsed = GroupEntity.safeParse({
			id: 'elxJK6',
			title: null,
			recipient_count: 3,
			something_new: true,
		});
		expect(parsed.success).toBe(true);
		expect(GroupEntity.safeParse({ title: 'no id' }).success).toBe(false);
	});
});
