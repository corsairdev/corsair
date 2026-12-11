// Live Lark reads. Needs LARK_APP_ID and LARK_APP_SECRET of a custom app
// (Developer Console, Credentials & Basic Info) with the bot ability and the
// `im:chat:readonly`, `calendar:calendar:readonly` and
// `contact:department.base:readonly` scopes; LARK_REGION=feishu for a Feishu
// app. Skips with a warning without them. Reads only: nothing is sent or
// changed.
import { createLarkOperation } from './endpoints';
import type { LarkContext } from './index';
import { lark } from './index';

const appId = process.env.LARK_APP_ID;
const appSecret = process.env.LARK_APP_SECRET;
const region = process.env.LARK_REGION === 'feishu' ? 'feishu' : 'lark';
const configured = Boolean(appId && appSecret);

if (!configured) {
	process.stderr.write(
		'Skipping live Lark integration test. Set LARK_APP_ID and LARK_APP_SECRET (and LARK_REGION=feishu for a Feishu app).\n',
	);
}

const live = configured ? it : it.skip;

/** Each read gets time for the client's rate-limit waits (a minute at most). */
const READ_TIMEOUT_MS = 120_000;

let token: Promise<string> | undefined;

/** One tenant token for the whole run (it lasts two hours). */
function tenantToken(): Promise<string> {
	if (!token) {
		// `unknown` because the key builder is read off the plugin object without its generics.
		const build = lark({ appId, appSecret, region }).keyBuilder as unknown as (
			ctx: unknown,
			source: string,
		) => Promise<string>;
		token = build({ authType: 'api_key', keys: {} }, 'endpoint');
	}
	return token;
}

async function context(): Promise<LarkContext> {
	return {
		key: await tenantToken(),
		options: { authType: 'api_key', region, appId, appSecret },
		keys: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as LarkContext;
}

live(
	"lists the bot's group chats a page at a time",
	async () => {
		const page = await createLarkOperation('chats.list')(await context(), {
			page_size: 5,
		});
		expect(typeof page.has_more).toBe('boolean');
		expect(Array.isArray(page.items ?? [])).toBe(true);
	},
	READ_TIMEOUT_MS,
);

live(
	"lists the app's calendars",
	async () => {
		const page = await createLarkOperation('calendars.list')(await context(), {
			page_size: 50,
		});
		expect(Array.isArray(page.calendar_list ?? [])).toBe(true);
	},
	READ_TIMEOUT_MS,
);

live(
	'lists the top-level departments the app can see',
	async () => {
		const page = await createLarkOperation('departments.listChildren')(
			await context(),
			{ department_id: '0', page_size: 10 },
		);
		expect(typeof page.has_more).toBe('boolean');
	},
	READ_TIMEOUT_MS,
);
