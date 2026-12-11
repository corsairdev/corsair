// Descriptions say what is true (Y25). What a destructive rating does depends on the permission mode
// (`cautious` asks for approval, `open` runs the call, `strict` and `readonly` deny it), so no description
// promises approval: each rated one gives its own reason and says the call "is rated destructive."
import { gustoEndpointMeta } from './endpoints/catalog';

const entries = Object.entries(
	gustoEndpointMeta as Record<
		string,
		{ riskLevel: string; description?: string }
	>,
);

describe('descriptions say what is true (Y25)', () => {
	it('no description promises approval', () => {
		for (const [id, meta] of entries) {
			expect([id, meta.description]).not.toEqual([
				id,
				expect.stringMatching(
					/waits? for approval|needs? approval|requires? approval|asks? for approval/i,
				),
			]);
		}
	});

	it('a description that rates its own call belongs to a destructive operation', () => {
		// "which is rated destructive" names another operation's rating and is left out.
		const rated = entries.filter(([, meta]) =>
			/(the call|this read) is rated destructive/.test(meta.description ?? ''),
		);
		expect(rated.length).toBe(17);
		for (const [id, meta] of rated) {
			expect([id, meta.riskLevel]).toEqual([id, 'destructive']);
		}
	});
});
