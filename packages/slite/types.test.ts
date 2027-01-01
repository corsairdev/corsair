import { createCorsair } from 'corsair/core';
import { slite } from './index';

// Compile-time checks: `pnpm typecheck` fails when a client offers operations
// its connection can't run.
export const typeChecks = () => {
	const keyed = createCorsair({
		plugins: [
			slite({ hooks: { notes: { create: { after: async () => {} } } } }),
		],
	});
	const signedIn = createCorsair({
		plugins: [
			slite({
				authType: 'managed',
				permissions: {
					mode: 'cautious',
					overrides: { 'mcp.createNote': 'require_approval' },
				},
				hooks: { mcp: { createNote: { after: async () => {} } } },
			}),
		],
	});
	void keyed.slite.api.notes.search({ query: 'a' });
	void signedIn.slite.api.mcp.searchNotes({ query: 'a' });
	// @ts-expect-error A key can't reach the MCP tools.
	void keyed.slite.api.mcp;
	// @ts-expect-error A sign-in can't reach the REST API.
	void signedIn.slite.api.notes;
	// @ts-expect-error `query` is required.
	void signedIn.slite.api.mcp.searchNotes({});
};

it('types each way of connecting by its own operations', () => {
	expect(typeof typeChecks).toBe('function');
});
