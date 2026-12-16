// Live RingCentral reads. Needs RINGCENTRAL_JWT (a JWT credential from the Developer
// Console, Credentials) with RINGCENTRAL_CLIENT_ID and RINGCENTRAL_CLIENT_SECRET of an app
// that accepts the JWT flow and has the ReadAccounts, ReadMessages and ReadCallLog
// permissions; skips with a warning without them. Reads only: nothing is sent or changed.
import { createRingCentralOperation } from './endpoints';
import type { RingCentralContext } from './index';
import { ringcentral } from './index';

const jwt = process.env.RINGCENTRAL_JWT;
const clientId = process.env.RINGCENTRAL_CLIENT_ID;
const clientSecret = process.env.RINGCENTRAL_CLIENT_SECRET;
const configured = Boolean(jwt && clientId && clientSecret);

if (!configured) {
	process.stderr.write(
		'Skipping live RingCentral integration test. Set RINGCENTRAL_JWT, RINGCENTRAL_CLIENT_ID and RINGCENTRAL_CLIENT_SECRET.\n',
	);
}

const live = configured ? it : it.skip;

/**
 * Each read gets its own time: the client allows 60 seconds per HTTP attempt
 * and waits out a 429 (RingCentral blocks a rate-limit group for 60 seconds).
 */
const READ_TIMEOUT_MS = 240_000;

let token: Promise<string> | undefined;

/** One token for the whole run: the Auth group allows 5 a minute. */
function accessToken(): Promise<string> {
	if (!token) {
		// `unknown` because the key builder is read off the plugin object without its generics.
		const build = ringcentral({ jwt, clientId, clientSecret })
			.keyBuilder as unknown as (
			ctx: unknown,
			source: string,
		) => Promise<string>;
		token = build({ authType: 'api_key', keys: {} }, 'endpoint');
	}
	return token;
}

async function context(): Promise<RingCentralContext> {
	return {
		key: await accessToken(),
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as RingCentralContext;
}

live(
	'reads the extension the JWT belongs to',
	async () => {
		const me = await createRingCentralOperation('extensions.get')(
			await context(),
			{ accountId: '~', extensionId: '~' },
		);
		expect(me.id).toEqual(expect.any(Number));
	},
	READ_TIMEOUT_MS,
);

live(
	'reads the newest messages a page at a time',
	async () => {
		const page = await createRingCentralOperation('messages.list')(
			await context(),
			{ accountId: '~', extensionId: '~', perPage: 5 },
		);
		expect(Array.isArray(page.records)).toBe(true);
		expect(page.paging?.perPage).toBe(5);
	},
	READ_TIMEOUT_MS,
);

live(
	'reads the call log',
	async () => {
		const log = await createRingCentralOperation('callLog.list')(
			await context(),
			{ accountId: '~', extensionId: '~', perPage: 5 },
		);
		expect(Array.isArray(log.records)).toBe(true);
	},
	READ_TIMEOUT_MS,
);
