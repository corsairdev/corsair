import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { slack } from './index';

const savedIds: (string | undefined)[] = [];

async function buildCorsair() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'slack');
	const corsair = createCorsair({
		plugins: [
			slack({
				webhookHooks: {
					messages: {
						message: {
							after: async (_ctx, response) => {
								savedIds.push(response.corsairEntityId);
							},
						},
					},
				},
			}),
		],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? 'test-kek-0123456789abcdef0123456789abcdef',
	});
	await corsair.slack.keys.issue_new_dek();
	return { corsair, testDb };
}

type Corsair = Awaited<ReturnType<typeof buildCorsair>>['corsair'];

let seq = 0;
const deliver = (corsair: Corsair, event: Record<string, unknown>) =>
	processWebhook(
		corsair,
		{ 'content-type': 'application/json' },
		JSON.stringify({
			token: 'tok',
			team_id: 'T123',
			api_app_id: 'A123',
			type: 'event_callback',
			event_id: `Ev${++seq}`,
			event_time: 1796660000,
			event,
		}),
		{},
		{ plugin: 'slack', hubVerified: true },
	);

const ORIGINAL_TS = '1796660000.000100';
const posted = {
	type: 'message',
	user: 'U1',
	text: 'hello',
	ts: ORIGINAL_TS,
	event_ts: ORIGINAL_TS,
	channel: 'C1',
	channel_type: 'channel',
};
const edited = {
	type: 'message',
	subtype: 'message_changed',
	hidden: true,
	channel: 'C1',
	channel_type: 'channel',
	ts: '1796660100.000400',
	event_ts: '1796660100.000400',
	message: {
		type: 'message',
		user: 'U1',
		text: 'hello, edited',
		ts: ORIGINAL_TS,
		edited: { user: 'U1', ts: '1796660099.000000' },
	},
	previous_message: {
		type: 'message',
		user: 'U1',
		text: 'hello',
		ts: ORIGINAL_TS,
	},
};
const deleted = {
	type: 'message',
	subtype: 'message_deleted',
	hidden: true,
	channel: 'C1',
	channel_type: 'channel',
	ts: '1796660200.000500',
	event_ts: '1796660200.000500',
	deleted_ts: ORIGINAL_TS,
	previous_message: posted,
};

describe('slack webhooks save through applyChanges', () => {
	let corsair: Corsair;
	let testDb: Awaited<ReturnType<typeof buildCorsair>>['testDb'];
	beforeEach(async () => {
		savedIds.length = 0;
		const built = await buildCorsair();
		corsair = built.corsair;
		testDb = built.testDb;
	});
	afterEach(() => {
		jest.restoreAllMocks();
		testDb.cleanup();
	});

	const stored = (ts = ORIGINAL_TS) =>
		corsair.slack.db.messages.findByEntityId(ts);

	it('saves a posted message and returns its corsair entity id', async () => {
		const res = await deliver(corsair, posted);
		const row = await stored();
		expect(row?.data.text).toBe('hello');
		expect(res.response?.success).toBe(true);
		expect(row?.id).toBeTruthy();
		expect(savedIds).toEqual([row?.id]);
	});

	it('keeps thread_ts on a thread reply', async () => {
		const replyTs = '1796660005.000200';
		await deliver(corsair, {
			...posted,
			ts: replyTs,
			event_ts: replyTs,
			thread_ts: ORIGINAL_TS,
		});
		expect((await stored(replyTs))?.data.thread_ts).toBe(ORIGINAL_TS);
	});

	it('updates the text when the message is edited', async () => {
		await deliver(corsair, posted);
		await deliver(corsair, edited);
		expect((await stored())?.data.text).toBe('hello, edited');
	});

	it('does not overwrite an edit with the original delivered after it', async () => {
		await deliver(corsair, edited);
		await deliver(corsair, posted);
		expect((await stored())?.data.text).toBe('hello, edited');
	});

	it('removes the row when the message is deleted', async () => {
		await deliver(corsair, posted);
		await deliver(corsair, deleted);
		expect(await stored()).toBeNull();
	});

	it('answers 500 so the delivery is retried when the save fails', async () => {
		jest.spyOn(testDb.db, 'insertInto').mockImplementation(() => {
			throw new Error('db down');
		});
		const res = await deliver(corsair, posted);
		expect(res.response).toMatchObject({ success: false, statusCode: 500 });
		expect(String(res.response?.error)).toContain('db down');
	});

	it('saves a team_join user', async () => {
		await deliver(corsair, {
			type: 'team_join',
			user: {
				id: 'U7',
				team_id: 'T123',
				name: 'ada',
				profile: { email: 'a@x.io' },
			},
			cache_ts: 1,
			event_ts: '1796660300.000100',
		});
		const row = await corsair.slack.db.users.findByEntityId('U7');
		expect(row?.data.email).toBe('a@x.io');
	});
});
