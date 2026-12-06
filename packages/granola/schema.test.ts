import { GranolaSchema } from './schema';
import { FolderEntity, NoteEntity } from './schema/database';

describe('GranolaSchema', () => {
	it('keeps notes, folders and spaces', () => {
		expect(Object.keys(GranolaSchema.entities).sort()).toEqual([
			'folders',
			'notes',
			'spaces',
		]);
	});

	it('stores note metadata only, never summaries, transcripts or owners', () => {
		const parsed = NoteEntity.parse({
			id: 'not_1d3tmYTlCICgjy',
			title: 'Quarterly review',
			created_at: '2026-01-27T15:30:00Z',
			updated_at: null,
			owner: { name: 'Oat Benson', email: 'oat@granola.ai' },
			summary_text: 'private',
			transcript: [{ text: 'private' }],
		});
		expect(parsed).toEqual({
			id: 'not_1d3tmYTlCICgjy',
			title: 'Quarterly review',
			created_at: '2026-01-27T15:30:00Z',
			updated_at: null,
		});
		expect(FolderEntity.safeParse({ name: 'no id' }).success).toBe(false);
	});
});
