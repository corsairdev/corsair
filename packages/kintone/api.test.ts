import { createKintoneOperation } from './endpoints';
import type { KintoneContext } from './index';

// An API token, or login:password, and the account's Kintone host.
const key = process.env.KINTONE_API_KEY;
const domain = process.env.KINTONE_DOMAIN;

if (!key || !domain)
	process.stderr.write(
		'Skipping Kintone live test. Set KINTONE_API_KEY and KINTONE_DOMAIN (such as acme.kintone.com).\n',
	);

(key && domain ? it : it.skip)(
	'reads one page of apps from the account',
	async () => {
		const ctx = {
			key,
			options: { domain },
			db: {},
			$getAccountId: () => Promise.resolve('live-test'),
		} as unknown as KintoneContext;
		const apps = await createKintoneOperation('apps.list')(ctx, { limit: 1 });
		expect(apps).toEqual(expect.objectContaining({ apps: expect.any(Array) }));
	},
	30_000,
);
