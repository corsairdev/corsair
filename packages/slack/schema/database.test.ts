import { SlackChannel, SlackMessage } from './database';

describe('slack stored rows keep fields search reads', () => {
	it('message keeps blocks, files, attachments and profiles', () => {
		const raw = {
			id: 'm1',
			channel: 'C1',
			blocks: [{ type: 'rich_text' }],
			files: [{ id: 'F1' }],
			attachments: [{ text: 'a' }],
			user_profile: { real_name: 'Ada' },
			bot_profile: { name: 'bot' },
		};
		expect(SlackMessage.parse(raw)).toMatchObject(raw);
	});

	it('channel keeps the IM peer user', () => {
		expect(SlackChannel.parse({ id: 'D1', is_im: true, user: 'U2' }).user).toBe(
			'U2',
		);
	});
});
