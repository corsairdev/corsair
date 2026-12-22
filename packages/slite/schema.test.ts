import { SliteSchema } from './schema';
import { NoteEntity } from './schema/database';

describe('SliteSchema', () => {
	it('keeps notes and tags, not users', () => {
		expect(Object.keys(SliteSchema.entities).sort()).toEqual(['notes', 'tags']);
	});

	it('stores note metadata and drops the content', () => {
		const parsed = NoteEntity.parse({
			id: 'n1',
			title: 'Handbook',
			parentNoteId: null,
			url: 'https://x.slite.com/app/docs/n1',
			content: '# secret body',
		});
		expect(parsed).toEqual({
			id: 'n1',
			title: 'Handbook',
			parentNoteId: null,
			url: 'https://x.slite.com/app/docs/n1',
		});
		expect(NoteEntity.safeParse({ title: 'no id' }).success).toBe(false);
	});
});
