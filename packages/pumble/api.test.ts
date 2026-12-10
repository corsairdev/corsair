// Live Pumble reads through the API Keys addon. Needs PUMBLE_API_KEY (a key from the
// addon in a test workspace); skips with a warning without it. Reads only.
import { createPumbleOperation } from './endpoints';
import type { PumbleContext } from './index';

const key = process.env.PUMBLE_API_KEY;
const live = Boolean(key);

if (!live) {
	process.stderr.write(
		'Skipping live Pumble integration test. Set PUMBLE_API_KEY.\n',
	);
}

function context(): PumbleContext {
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as PumbleContext;
}

(live ? it : it.skip)(
	'reads the key user, the workspace users and the channels',
	async () => {
		const me = await createPumbleOperation('users.me')(context(), {});
		expect(typeof me.id).toBe('string');
		const users = await createPumbleOperation('users.list')(context(), {});
		expect(users.some((user) => user.id === me.id)).toBe(true);
		const groups = await createPumbleOperation('userGroups.list')(
			context(),
			{},
		);
		expect(Array.isArray(groups)).toBe(true);
		const channels = await createPumbleOperation('channels.list')(
			context(),
			{},
		);
		expect(channels.length).toBeGreaterThan(0);
	},
	60_000,
);

(live ? it : it.skip)(
	'reads a public channel, its messages and the scheduled messages',
	async () => {
		const channels = await createPumbleOperation('channels.list')(
			context(),
			{},
		);
		const open = channels.find(
			(info) => info.channel?.channelType === 'PUBLIC',
		);
		expect(open).toBeDefined();
		const channelId = open?.channel?.id ?? '';
		const info = await createPumbleOperation('channels.get')(context(), {
			channelId,
		});
		expect(info.channel?.id).toBe(channelId);
		const page = await createPumbleOperation('messages.list')(context(), {
			channelId,
			limit: 5,
		});
		expect(Array.isArray(page.messages)).toBe(true);
		const scheduled = await createPumbleOperation('scheduledMessages.list')(
			context(),
			{ channelId },
		);
		expect(Array.isArray(scheduled.scheduledMessages)).toBe(true);
	},
	60_000,
);

(live ? it : it.skip)(
	'reports a missing message as not found',
	async () => {
		const channels = await createPumbleOperation('channels.list')(
			context(),
			{},
		);
		const channelId = channels[0]?.channel?.id ?? '';
		await expect(
			createPumbleOperation('messages.get')(context(), {
				messageId: '000000000000000000000000',
				channelId,
			}),
		).rejects.toMatchObject({ status: 404 });
	},
	60_000,
);
