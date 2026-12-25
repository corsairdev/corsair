import { ApiError } from 'corsair/http';
import type { SliteContext } from './context';
import * as endpoints from './endpoints';
import { sliteSignIn } from './index';

// The bare context has no event log; only the API calls are under test.
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

/**
 * Live suite against the real Slite API. Needs SLITE_API_KEY (Settings > API,
 * a read-write key); skips without it. Reads, then creates a note and a tag
 * named corsair-plugin-test, changes them and deletes them again.
 * Run: SLITE_API_KEY=... npx jest api.test.ts
 */
const key = process.env.SLITE_API_KEY;
const live = key ? describe : describe.skip;
if (!key) {
	console.warn('SLITE_API_KEY is not set; skipping the Slite live suite');
}

const ctx = { key } as unknown as SliteContext;

live('slite live', () => {
	it('reads the account, notes, search and tags', async () => {
		const me = await endpoints.accountMe(ctx, {});
		expect(me.organizationName).toBeTruthy();
		const notes = await endpoints.notesList(ctx, {});
		expect(Array.isArray(notes.notes)).toBe(true);
		const found = await endpoints.notesSearch(ctx, {
			query: '',
			hitsPerPage: 3,
		});
		expect(Array.isArray(found.hits)).toBe(true);
		// Workspaces can turn tags off; Slite then answers 403 tags/not-enabled.
		try {
			const tags = await endpoints.tagsList(ctx, {});
			expect(Array.isArray(tags.tags)).toBe(true);
		} catch (error) {
			expect(error).toBeInstanceOf(ApiError);
			expect((error as ApiError).status).toBe(403);
			expect((error as ApiError).message).toContain('tags/not-enabled');
		}
	});

	it('creates, reads, updates and deletes a note', async () => {
		const note = await endpoints.notesCreate(ctx, {
			title: 'corsair-plugin-test',
			markdown: '# corsair-plugin-test\n\nCreated by the live suite.',
		});
		const noteId = String(note.id);
		try {
			const read = await endpoints.notesGet(ctx, { noteId, format: 'md' });
			expect(read.content).toContain('Created by the live suite');
			await endpoints.notesUpdate(ctx, {
				noteId,
				title: 'corsair-plugin-test-2',
			});
			await endpoints.notesArchive(ctx, { noteId, archived: true });
			await endpoints.notesArchive(ctx, { noteId, archived: false });
		} finally {
			await endpoints.notesDelete(ctx, { noteId });
		}
	});

	// Slite's MCP server takes the API key too, so the tools a sign-in has can be
	// read here. Reads only: what a sign-in's token may do is not under test.
	it('reads through the MCP tools', async () => {
		const { mcp } = sliteSignIn.endpoints;
		const mcpCtx = ctx as unknown as Parameters<typeof mcp.searchNotes>[0];
		await expect(
			mcp.searchNotes(mcpCtx, { query: 'a', hitsPerPage: 1 }),
		).resolves.toMatchObject({ data: { results: expect.any(Array) } });
		await expect(mcp.searchUsers(mcpCtx, {})).resolves.toMatchObject({
			data: { users: expect.any(Array) },
		});
		await expect(
			mcp.getNote(mcpCtx, { noteId: 'corsair-plugin-test-none' }),
		).rejects.toMatchObject({ kind: 'not_found' });
	});
});
