// Live Text (LiveChat) reads. Needs LIVECHAT_ACCOUNT_ID and LIVECHAT_PAT (a
// personal access token with the agents--all:ro and chats--all:ro scopes);
// skips with a warning without them. Reads only.
import { createLiveChatOperation } from './endpoints';
import type { LiveChatContext } from './index';

const account = process.env.LIVECHAT_ACCOUNT_ID;
const pat = process.env.LIVECHAT_PAT;

if (!account || !pat) {
	process.stderr.write(
		'Skipping live LiveChat integration test. Set LIVECHAT_ACCOUNT_ID and LIVECHAT_PAT.\n',
	);
}

function context(): LiveChatContext {
	return {
		key: `pat:${account}:${pat}`,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as LiveChatContext;
}

(account && pat ? it : it.skip)(
	'lists agents and chats',
	async () => {
		await createLiveChatOperation('configuration.listAgents')(
			context(),
			{} as never,
		);
		await createLiveChatOperation('agent.listChats')(context(), {
			limit: 5,
		} as never);
	},
	60_000,
);
