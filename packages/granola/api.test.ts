import { createCorsair } from 'corsair/core';
import { granola } from './index';

/**
 * Live suite against the real Granola API. Needs GRANOLA_API_KEY (Granola
 * desktop app > Settings > Connectors > API keys; Business or Enterprise
 * plan); skips without it. It only reads: notes, one note with its
 * transcript, both searches, folders, spaces and webhook endpoints. It never
 * deletes a note or transcript. With GRANOLA_LIVE_WEBHOOK=1 it also creates
 * a webhook endpoint (https://example.com/corsair-plugin-test, disabled at
 * once), updates it and deletes it again.
 * Run: GRANOLA_API_KEY=... npx jest api.test.ts
 */
const key = process.env.GRANOLA_API_KEY;
const live = key ? describe : describe.skip;
if (!key) {
	console.warn('GRANOLA_API_KEY is not set; skipping the Granola live suite');
}
const webhookIt = process.env.GRANOLA_LIVE_WEBHOOK === '1' ? it : it.skip;

// Through createCorsair, as an app would use it (no database).
const api = createCorsair({ plugins: [granola({ key })] }).granola.api;

live('granola live', () => {
	it('lists notes and reads the newest with its transcript', async () => {
		const page = await api.notes.list({ page_size: 5 });
		expect(Array.isArray(page.notes)).toBe(true);
		expect(typeof page.hasMore).toBe('boolean');
		const first = page.notes?.[0];
		if (!first?.id) return;
		const note = await api.notes.get({ note_id: first.id });
		expect(note.id).toBe(first.id);
		const transcript = await api.transcripts.get({
			note_id: first.id,
			page_size: 10,
		});
		expect(Array.isArray(transcript.transcript)).toBe(true);
	});

	it('searches notes and transcripts', async () => {
		const notes = await api.notes.search({ keywords: ['meeting'] });
		expect(Array.isArray(notes.notes)).toBe(true);
		const said = await api.transcripts.search({
			keywords: ['thanks'],
		});
		expect(Array.isArray(said.notes)).toBe(true);
	});

	it('lists folders and webhook endpoints', async () => {
		const folders = await api.folders.list({ page_size: 10 });
		expect(Array.isArray(folders.folders)).toBe(true);
		const hooks = await api.webhookEndpoints.list({});
		expect(Array.isArray(hooks.webhook_endpoints)).toBe(true);
	});

	webhookIt('creates, updates and deletes a webhook endpoint', async () => {
		const created = await api.webhookEndpoints.create({
			url: 'https://example.com/corsair-plugin-test',
			scopes: ['personal'],
			events: ['note.generated'],
		});
		const id = String(created.id);
		try {
			expect(created.signing_secret).toMatch(/^whsec_/);
			const updated = await api.webhookEndpoints.update({
				webhook_endpoint_id: id,
				enabled: false,
			});
			expect(updated.enabled).toBe(false);
		} finally {
			const deleted = await api.webhookEndpoints.delete({
				webhook_endpoint_id: id,
			});
			expect(deleted.deleted).toBe(true);
		}
	});
});
