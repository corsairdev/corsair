import { request } from 'corsair/http';
import type { GranolaContext } from './context';
import { notesDelete, notesGet, notesList } from './endpoints';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));
jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
const NOTE = 'not_1d3tmYTlCICgjy';

/**
 * An in-memory `notes` table with the three calls the operations make.
 * `unknown` row values: it stores whatever the operation hands it, as the
 * real table does.
 */
function table() {
	const rows = new Map<string, Record<string, unknown>>();
	return {
		rows,
		findByEntityId: jest.fn(async (id: string) =>
			rows.has(id) ? { data: rows.get(id) } : null,
		),
		upsertByEntityId: jest.fn(
			async (id: string, data: Record<string, unknown>) => {
				rows.set(id, data);
			},
		),
		deleteByEntityId: jest.fn(async (id: string) => rows.delete(id)),
	};
}

/**
 * The operations read only `key`, `database` and `db` from their context, so
 * a stub with those stands in for the full plugin context.
 */
function context(notes: ReturnType<typeof table>): GranolaContext {
	const stub = { key: 'grn_test', database: {}, db: { notes } };
	return stub as unknown as GranolaContext;
}

const summary = {
	id: NOTE,
	object: 'note',
	title: 'Quarterly review',
	owner: { name: 'Oat Benson', email: 'oat@granola.ai' },
	created_at: '2026-01-27T15:30:00Z',
	updated_at: '2026-01-27T16:00:00Z',
	deleted_at: null,
};

describe('granola local notes table', () => {
	beforeEach(() => mockRequest.mockReset());

	it('keeps the web_url from notes.get when notes.list (which has none) refreshes the row', async () => {
		const notes = table();
		const ctx = context(notes);
		mockRequest.mockResolvedValueOnce({
			...summary,
			web_url: 'https://notes.granola.ai/d/abc',
			summary_text: 'private summary',
		});
		await notesGet(ctx, { note_id: NOTE });
		mockRequest.mockResolvedValueOnce({
			notes: [{ ...summary, title: 'Renamed' }],
			hasMore: false,
			cursor: null,
		});
		await notesList(ctx, {});
		expect(notes.rows.get(NOTE)).toEqual({
			id: NOTE,
			title: 'Renamed',
			created_at: '2026-01-27T15:30:00Z',
			updated_at: '2026-01-27T16:00:00Z',
			deleted_at: null,
			web_url: 'https://notes.granola.ai/d/abc',
		});
	});

	it('lets an explicit null replace a stored value', async () => {
		const notes = table();
		notes.rows.set(NOTE, { id: NOTE, title: 'Old', web_url: 'https://x' });
		mockRequest.mockResolvedValueOnce({ ...summary, title: null });
		await notesGet(context(notes), { note_id: NOTE });
		expect(notes.rows.get(NOTE)).toMatchObject({
			title: null,
			web_url: 'https://x',
		});
	});

	it('removes the local row once Granola confirms notes.delete', async () => {
		const notes = table();
		notes.rows.set(NOTE, { id: NOTE, title: 'Quarterly review' });
		mockRequest.mockResolvedValueOnce({
			id: NOTE,
			object: 'note',
			deleted: true,
			permanent: false,
		});
		await notesDelete(context(notes), { note_id: NOTE });
		expect(notes.deleteByEntityId).toHaveBeenCalledWith(NOTE);
		expect(notes.rows.has(NOTE)).toBe(false);
	});

	it('keeps the local row when the delete fails', async () => {
		const notes = table();
		notes.rows.set(NOTE, { id: NOTE, title: 'Quarterly review' });
		mockRequest.mockRejectedValueOnce(new Error('network down'));
		await expect(
			notesDelete(context(notes), { note_id: NOTE, permanent: true }),
		).rejects.toThrow('network down');
		expect(notes.rows.has(NOTE)).toBe(true);
	});
});

describe('granola local notes table, id spelling', () => {
	beforeEach(() => mockRequest.mockReset());

	it("removes the row under Granola's spelling of the id, not the caller's", async () => {
		const notes = table();
		notes.rows.set(NOTE, { id: NOTE, title: 'Quarterly review' });
		mockRequest.mockResolvedValueOnce({
			id: NOTE,
			object: 'note',
			deleted: true,
			permanent: false,
		});
		await notesDelete(context(notes), { note_id: NOTE.toUpperCase() });
		expect(notes.deleteByEntityId).toHaveBeenCalledWith(NOTE);
		expect(notes.rows.has(NOTE)).toBe(false);
	});
});
