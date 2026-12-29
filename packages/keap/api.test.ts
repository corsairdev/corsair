// Live Keap reads. Needs KEAP_API_KEY (a Personal Access Token or Service Account Key, or an OAuth
// access token: all three go as a Bearer token); skips with a warning without it.
import { createKeapOperation } from './endpoints';
import type { KeapContext } from './index';

const key = process.env.KEAP_API_KEY;

if (!key) {
	process.stderr.write(
		'Skipping live Keap integration test. Set KEAP_API_KEY.\n',
	);
}

function context(): KeapContext {
	return {
		key: key as string,
		options: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as KeapContext;
}

(key ? it : it.skip)(
	'reads the signed-in user and one page of contacts, tags and REST hooks',
	async () => {
		const me = await createKeapOperation('oauth.getUserInfo')(context(), {});
		expect(me).toEqual(expect.objectContaining({ sub: expect.anything() }));
		const contacts = await createKeapOperation('contacts.list')(context(), {
			page_size: 1,
		});
		expect(Array.isArray(contacts.contacts)).toBe(true);
		const tags = await createKeapOperation('tags.list')(context(), {
			page_size: 1,
		});
		expect(Array.isArray(tags.tags)).toBe(true);
		const hooks = await createKeapOperation('hooks.list')(context(), {});
		expect(Array.isArray(hooks)).toBe(true);
	},
	30_000,
);
