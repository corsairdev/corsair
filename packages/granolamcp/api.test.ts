import { createCorsair } from 'corsair/core';
import { granolamcp } from './index';

/**
 * Live suite against Granola's real MCP server. Needs
 * GRANOLA_MCP_ACCESS_TOKEN, an OAuth access token for https://mcp.granola.ai/mcp
 * (sign in with a client registered at https://mcp-auth.granola.ai/oauth2/register;
 * tokens last six hours); skips without it. It only reads: account, folders,
 * templates, meeting search and list, one meeting, and a Granola Chat query.
 * Run: GRANOLA_MCP_ACCESS_TOKEN=... npx jest api.test.ts
 */
const key = process.env.GRANOLA_MCP_ACCESS_TOKEN;
const live = key ? describe : describe.skip;
if (!key) {
	console.warn(
		'GRANOLA_MCP_ACCESS_TOKEN is not set; skipping the Granola MCP live suite',
	);
}

// Through createCorsair, as an app would use it (no database).
const api = createCorsair({ plugins: [granolamcp({ key })] }).granolamcp.api;

const textOf = (result: { content: { text?: string }[] }) =>
	result.content.map((block) => block.text ?? '').join('\n');

live('granolamcp live', () => {
	it('reads the connected account', async () => {
		const result = await api.account.getInfo({});
		expect(JSON.parse(textOf(result))).toHaveProperty('email');
	});

	it('lists folders and templates as JSON text', async () => {
		const folders = JSON.parse(textOf(await api.folders.list({ limit: 3 })));
		expect(Array.isArray(folders.folders)).toBe(true);
		const templates = JSON.parse(textOf(await api.templates.list({})));
		expect(Array.isArray(templates.templates)).toBe(true);
	});

	it('searches and lists meetings, then reads the first one', async () => {
		const search = textOf(await api.meetings.search({ limit: 3 }));
		expect(search).toContain('<pagination');
		const list = textOf(
			await api.meetings.list({ time_range: 'last_30_days', limit: 3 }),
		);
		expect(list).toContain('<pagination');

		const id = search.match(/<meeting id="([^"]+)"/)?.[1];
		if (!id) return;
		const meeting = textOf(
			await api.meetings.get({ meeting_ids: [id], attachments: 'none' }),
		);
		expect(meeting).toContain(id);
	});

	it('answers a Granola Chat query', async () => {
		const answer = textOf(
			await api.meetings.query({
				query: 'What was my most recent meeting about?',
			}),
		);
		expect(answer.length).toBeGreaterThan(0);
	});
});
