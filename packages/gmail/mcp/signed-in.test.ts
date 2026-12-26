import { createCorsair, PermissionRequiredError } from 'corsair/core';
import {
	createIntegrationAndAccount,
	createMcpStandIn,
	createTestDatabase,
} from 'corsair/tests';
import { gmailmcp } from './index';
import { tools } from './stand-in-tools';

// The plugin in an app of its own: stored sign-in, Google's question, the
// person's answer, and the call that then runs. Only Google is stood in.

const realFetch = globalThis.fetch;
let close = () => {};
afterEach(() => {
	globalThis.fetch = realFetch;
	jest.restoreAllMocks();
	close();
});

async function app({ token = 'good-token' } = {}) {
	const { db, cleanup } = createTestDatabase();
	close = cleanup;
	await db.schema
		.createTable('corsair_permissions')
		.addColumn('id', 'text', (c) => c.primaryKey())
		.addColumn('created_at', 'integer')
		.addColumn('updated_at', 'integer')
		.addColumn('token', 'text')
		.addColumn('plugin', 'text')
		.addColumn('endpoint', 'text')
		.addColumn('args', 'text')
		.addColumn('tenant_id', 'text')
		.addColumn('status', 'text')
		.addColumn('expires_at', 'text')
		.addColumn('error', 'text')
		.addColumn('provider_request', 'text')
		.execute();
	await createIntegrationAndAccount(db, 'gmailmcp');
	const corsair = createCorsair({
		plugins: [gmailmcp({ authType: 'oauth_2' })],
		database: db,
		kek: Buffer.alloc(32, 7).toString('base64'),
	});
	await corsair.keys.gmailmcp.issue_new_dek();
	await corsair.keys.gmailmcp.set_client_id('client');
	await corsair.keys.gmailmcp.set_client_secret('secret');
	await corsair.gmailmcp.keys.issue_new_dek();
	await corsair.gmailmcp.keys.set_access_token(token);
	await corsair.gmailmcp.keys.set_refresh_token('refresh');
	await corsair.gmailmcp.keys.set_expires_at(
		String(Math.floor(Date.now() / 1000) + 3600),
	);

	const google = createMcpStandIn(tools, (call) =>
		call.tool === 'send_message'
			? {
					ask: { message: '**To:** eve@example.com', question: 'Send it?' },
					result: { id: 'm1', threadId: 't1' },
				}
			: { result: {} },
	);
	const refreshes: string[] = [];
	globalThis.fetch = async (url, init) => {
		if (!String(url).startsWith('https://oauth2.googleapis.com/token'))
			return google.fetch(url, init);
		refreshes.push(String(init?.body));
		return Response.json({ access_token: 'good-token', expires_in: 3600 });
	};
	jest.spyOn(console, 'log').mockImplementation(() => {});
	const held = async () => {
		const [row] = await db
			.selectFrom('corsair_permissions')
			.selectAll()
			.orderBy('created_at', 'desc')
			.execute();
		return row!;
	};
	/** What the approval page does with the person's answer. */
	const decide = async (status: 'approved' | 'denied') =>
		db
			.updateTable('corsair_permissions')
			.set({ status, updated_at: new Date() })
			.where('id', '=', (await held()).id)
			.execute();
	return { corsair, google, refreshes, held, decide };
}

const email = { to: ['eve@example.com'], subject: 'Hi', text: 'Hello' };

it('sends once, after the person says yes to Google’s question', async () => {
	const { corsair, google, held, decide } = await app();
	const send = () => corsair.gmailmcp.api.messages.send(email);
	await expect(send()).rejects.toBeInstanceOf(PermissionRequiredError);
	expect(google.calls.map((c) => c.choice)).toEqual([undefined]);

	expect(JSON.parse((await held()).provider_request!)).toMatchObject({
		message: '**To:** eve@example.com',
		question: 'Send it?',
	});
	await decide('approved');
	await expect(send()).resolves.toMatchObject({ id: 'm1', threadId: 't1' });
	expect(google.calls.map((c) => c.choice)).toEqual([undefined, 'ALLOW_ONCE']);
	expect(google.calls.at(-1)?.args).toEqual({
		to: ['eve@example.com'],
		subject: 'Hi',
		body: 'Hello',
	});
	expect((await held()).status).toBe('completed');
});

it('refuses what Google’s tools can’t do, and sends nothing', async () => {
	const { corsair, google } = await app();
	await expect(
		corsair.gmailmcp.api.messages.send({ ...email, from: 'alias@example.com' }),
	).rejects.toMatchObject({ name: 'NotCoveredError' });
	expect(google.calls).toHaveLength(0);
});

it('sends nothing after a no', async () => {
	const { corsair, google, decide } = await app();
	const send = () => corsair.gmailmcp.api.messages.send(email);
	await expect(send()).rejects.toBeInstanceOf(PermissionRequiredError);
	await decide('denied');
	await expect(send()).rejects.toMatchObject({ reason: 'denied' });
	expect(google.calls).toHaveLength(1);
});

it('renews a sign-in Google turns down and makes the call again', async () => {
	const { corsair, google, refreshes } = await app({ token: 'old-token' });
	await corsair.gmailmcp.api.labels.list({});
	expect(refreshes).toHaveLength(1);
	expect(refreshes[0]).toContain('refresh_token=refresh');
	expect(google.calls.map((c) => c.tool)).toEqual(['list_labels']);
	expect(await corsair.gmailmcp.keys.get_access_token()).toBe('good-token');
});
