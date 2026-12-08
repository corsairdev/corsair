import { createWufooOperation } from './endpoints';
import type { WufooContext } from './index';

// A Wufoo API key and the account subdomain (`acme` for acme.wufoo.com).
// Three reads: a free plan allows 100 API requests a day.
const key = process.env.WUFOO_API_KEY;
const subdomain = process.env.WUFOO_SUBDOMAIN;

if (!key || !subdomain)
	process.stderr.write(
		'Skipping Wufoo live test. Set WUFOO_API_KEY and WUFOO_SUBDOMAIN (acme for acme.wufoo.com).\n',
	);

(key && subdomain ? it : it.skip)(
	'reads the forms, one form’s entry count and the users without their keys',
	async () => {
		const ctx = {
			key,
			options: { subdomain },
			db: {},
			$getAccountId: () => Promise.resolve('live-test'),
		} as unknown as WufooContext;
		const forms = await createWufooOperation('forms.list')(ctx, {
			includeTodayCount: true,
		});
		const list = forms.Forms ?? [];
		expect(list.length).toBeGreaterThan(0);
		const hash = String(list[0]?.Hash);
		const count = await createWufooOperation('entries.count')(ctx, {
			identifier: hash,
		});
		expect(String(count.EntryCount)).toMatch(/^\d+$/);
		const users = await createWufooOperation('users.list')(ctx, {});
		expect(users.Users?.length).toBeGreaterThan(0);
		expect(JSON.stringify(users)).not.toContain(String(key));
	},
	30_000,
);
