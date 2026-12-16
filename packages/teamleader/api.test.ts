import { createTeamleaderOperation } from './endpoints';
import type { TeamleaderContext } from './index';

// A Teamleader Focus OAuth access token (it lasts about an hour).
const key = process.env.TEAMLEADER_ACCESS_TOKEN;

if (!key)
	process.stderr.write(
		'Skipping Teamleader live test. Set TEAMLEADER_ACCESS_TOKEN to an OAuth access token of a Teamleader Focus integration.\n',
	);

(key ? it : it.skip)(
	'reads the signed-in user and one contact',
	async () => {
		const ctx = {
			key,
			options: {},
			db: {},
			$getAccountId: () => Promise.resolve('live-test'),
			// `unknown` because a test context fills only the fields endpoints read.
		} as unknown as TeamleaderContext;
		const me = await createTeamleaderOperation('users.getMe')(ctx, {});
		expect(me.data?.id).toEqual(expect.any(String));
		const contacts = await createTeamleaderOperation('contacts.list')(ctx, {
			page: { size: 1, number: 1 },
		});
		expect(Array.isArray(contacts.data)).toBe(true);
	},
	30_000,
);
