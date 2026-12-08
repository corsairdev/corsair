import { createWufooOperation } from './endpoints';
import type { WufooContext } from './index';

// A Wufoo API key and the account subdomain (`acme` for acme.wufoo.com).
// Three reads: a free plan allows 100 API requests a day. The users check
// needs only the key; the entry-count check also needs at least one form the
// key's user can see.
const key = process.env.WUFOO_API_KEY;
const subdomain = process.env.WUFOO_SUBDOMAIN;

if (!key || !subdomain)
	process.stderr.write(
		'Skipping Wufoo live test. Set WUFOO_API_KEY and WUFOO_SUBDOMAIN (acme for acme.wufoo.com); the entry-count check also needs one form the key can see.\n',
	);

const live = key && subdomain ? it : it.skip;

function liveContext(): WufooContext {
	return {
		key,
		options: { subdomain },
		db: {},
		$getAccountId: () => Promise.resolve('live-test'),
	} as unknown as WufooContext;
}

live(
	'reads the users without their keys',
	async () => {
		const users = await createWufooOperation('users.list')(liveContext(), {});
		expect(users.Users?.length).toBeGreaterThan(0);
		expect(JSON.stringify(users)).not.toContain(String(key));
	},
	30_000,
);

live(
	'reads the forms and one form’s entry count (needs a form the key can see)',
	async () => {
		const ctx = liveContext();
		const forms = await createWufooOperation('forms.list')(ctx, {
			includeTodayCount: true,
		});
		const form = (forms.Forms ?? []).find(
			(item) => typeof item.Hash === 'string' && item.Hash !== '',
		);
		if (!form?.Hash) {
			throw new Error(
				'The entry-count check needs a Wufoo form the key can see: create one, or run only the users check',
			);
		}
		const count = await createWufooOperation('entries.count')(ctx, {
			identifier: form.Hash,
		});
		expect(String(count.EntryCount)).toMatch(/^\d+$/);
	},
	30_000,
);
