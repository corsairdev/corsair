import 'dotenv/config';
import { agentmail } from './index';

// Reads only, on the account of AGENTMAIL_API_KEY.
const key = process.env.AGENTMAIL_API_KEY;
if (!key) console.warn('AGENTMAIL_API_KEY is not set: live tests skipped');

(key ? describe : describe.skip)('AgentMail live API', () => {
	const api = agentmail({}).endpoints!;
	const ctx = {
		key,
		options: {},
		endpoints: {},
		$getAccountId: async () => 'live',
		database: undefined,
		db: {},
	} as never;

	it('knows the key', async () => {
		const me = await api.auth.me(ctx, {});
		expect(me.scope_type).toBeTruthy();
	});

	it('lists inboxes, and the messages and threads of one', async () => {
		const { inboxes } = await api.inboxes.list(ctx, { limit: 1 });
		const inbox_id = inboxes?.[0]?.inbox_id;
		expect(Array.isArray(inboxes)).toBe(true);
		if (!inbox_id) {
			console.warn('This account has no inbox: messages and threads not read');
			return;
		}
		const list = await api.messages.list(ctx, { inbox_id, limit: 2 });
		expect(Array.isArray(list.messages)).toBe(true);
		const threads = await api.threads.list(ctx, { inbox_id, limit: 2 });
		expect(Array.isArray(threads.threads)).toBe(true);
	});
});
