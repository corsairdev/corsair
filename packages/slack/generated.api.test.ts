import 'dotenv/config';
import { slackGeneratedEndpointsNested as api } from './endpoints/generated/catalog';
import { deleteMessage, postMessage, update } from './endpoints/messages';
import type { SlackContext } from './index';

/**
 * Live run of the generated operations and of acting as the person, in a
 * throwaway workspace: SLACK_TEST_BOT_TOKEN and SLACK_TEST_USER_TOKEN come
 * from one install of the app (bot + user token). The suite makes a channel,
 * schedules, posts, pins and bookmarks in it, then archives it.
 */
const bot = process.env.SLACK_TEST_BOT_TOKEN;
const user = process.env.SLACK_TEST_USER_TOKEN;
if (!bot || !user)
	console.warn(
		'Slack generated live tests skipped: SLACK_TEST_BOT_TOKEN or SLACK_TEST_USER_TOKEN is missing.',
	);
const live = bot && user ? describe : describe.skip;

const ctx = (withUser = true) =>
	({
		key: bot,
		keys: {
			get_access_token: async () => bot,
			get_user_token: async () => (withUser ? user : null),
		},
		db: {},
	}) as unknown as SlackContext;

async function raw(method: string, body: Record<string, unknown>) {
	const response = await fetch(`https://slack.com/api/${method}`, {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${bot}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(body),
	});
	return (await response.json()) as Record<string, any>;
}

live('Slack generated operations (live)', () => {
	let channel = '';
	let person = '';

	beforeAll(async () => {
		const me = await api.auth.test(ctx(), {});
		person = String(me.user_id);
		const created = await raw('conversations.create', {
			name: `corsair-plugin-test-${Date.now().toString(36)}`,
		});
		channel = created.channel.id;
		await raw('conversations.invite', { channel, users: person });
	}, 30_000);

	afterAll(async () => {
		if (channel) await raw('conversations.archive', { channel });
	});

	it('runs reads with the person token and falls back to the bot for bot-only scopes', async () => {
		const asBot = await api.auth.test(ctx(), { as_user: false });
		expect(asBot.user_id).not.toBe(person);
		expect((await api.team.get(ctx(), {})).team).toBeDefined();
		// team.billing:read is a bot scope only: the person token falls back.
		expect((await api.team.billingInfo(ctx(), {})).ok).toBe(true);
		expect(typeof (await api.dnd.get(ctx(), {})).dnd_enabled).toBe('boolean');
	});

	it('schedules, lists and deletes with the bot and as the person, each seeing only its own', async () => {
		const postAt = Math.floor(Date.now() / 1000) + 3600;
		const byBot = await api.messages.schedule(ctx(), {
			channel,
			post_at: postAt,
			text: 'scheduled by the bot (test)',
		});
		const byPerson = await api.messages.schedule(ctx(), {
			channel,
			post_at: postAt,
			text: 'scheduled as the person (test)',
			as_user: true,
		});
		const botList = await api.messages.listScheduled(ctx(), { channel });
		const personList = await api.messages.listScheduled(ctx(), {
			channel,
			as_user: true,
		});
		const ids = (list: typeof botList) =>
			(list.scheduled_messages ?? []).map((m) => m?.id);
		expect(ids(botList)).toEqual([byBot.scheduled_message_id]);
		expect(ids(personList)).toEqual([byPerson.scheduled_message_id]);
		await api.messages.deleteScheduled(ctx(), {
			channel,
			scheduled_message_id: String(byBot.scheduled_message_id),
		});
		await api.messages.deleteScheduled(ctx(), {
			channel,
			scheduled_message_id: String(byPerson.scheduled_message_id),
			as_user: true,
		});
	}, 30_000);

	it('posts, edits and deletes as the person, and refuses without a user token', async () => {
		const posted = await postMessage(ctx(), {
			channel,
			text: 'posted as the person (test)',
			as_user: true,
		});
		expect(posted.message?.user).toBe(person);
		await update(ctx(), {
			channel,
			ts: String(posted.ts),
			text: 'edited as the person (test)',
			as_user: true,
		});
		await deleteMessage(ctx(), {
			channel,
			ts: String(posted.ts),
			as_user: true,
		});
		await expect(
			postMessage(ctx(false), { channel, text: 'x', as_user: true }),
		).rejects.toThrow('has no user token');
	}, 30_000);

	it('pins and bookmarks in a channel', async () => {
		const posted = await postMessage(ctx(), {
			channel,
			text: 'posted by the bot (test)',
		});
		await api.pins.add(ctx(), { channel, timestamp: String(posted.ts) });
		expect((await api.pins.list(ctx(), { channel })).items).toHaveLength(1);
		await api.pins.remove(ctx(), { channel, timestamp: String(posted.ts) });
		const added = await api.bookmarks.add(ctx(), {
			channel_id: channel,
			title: 'Corsair',
			type: 'link',
			link: 'https://corsair.dev',
		});
		const id = String(added.bookmark?.id);
		await api.bookmarks.edit(ctx(), {
			channel_id: channel,
			bookmark_id: id,
			title: 'Corsair docs',
		});
		await api.bookmarks.remove(ctx(), { channel_id: channel, bookmark_id: id });
	}, 30_000);

	it('runs person-only methods with the person token', async () => {
		const snooze = await api.dnd.setSnooze(ctx(), { num_minutes: 5 });
		expect(snooze.snooze_enabled).toBe(true);
		await api.dnd.endSnooze(ctx(), {});
		const search = await api.messages.searchAll(ctx(), { query: 'test' });
		expect(search.ok).toBe(true);
		await expect(api.dnd.endSnooze(ctx(false), {})).rejects.toThrow(
			'has no user token',
		);
	}, 30_000);
});
