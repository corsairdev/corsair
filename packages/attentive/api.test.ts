// Live Attentive reads. Needs ATTENTIVE_API_KEY (an app's API key with the
// segments:Read scope); skips with a warning without it. Reads only: no one
// is subscribed and no event is sent.
import { createAttentiveOperation } from './endpoints';
import type { AttentiveContext } from './index';

const key = process.env.ATTENTIVE_API_KEY;

if (!key) {
	process.stderr.write(
		'Skipping live Attentive integration test. Set ATTENTIVE_API_KEY.\n',
	);
}

function context(): AttentiveContext {
	return {
		key: key as string,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as AttentiveContext;
}

(key ? it : it.skip)(
	'reads the token and the segments',
	async () => {
		await createAttentiveOperation('me.get')(context(), {});
		await createAttentiveOperation('segments.list')(context(), {} as never);
	},
	60_000,
);
