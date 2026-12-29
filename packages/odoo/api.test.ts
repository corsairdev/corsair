import { createOdooOperation } from './endpoints';
import type { OdooContext } from './index';

// An Odoo 19+ API key, the server address and, for a server with several
// databases, the database name.
const key = process.env.ODOO_API_KEY;
const url = process.env.ODOO_URL;
const database = process.env.ODOO_DATABASE;

if (!key || !url)
	process.stderr.write(
		'Skipping Odoo live test. Set ODOO_API_KEY and ODOO_URL (such as https://acme.odoo.com), plus ODOO_DATABASE when the server hosts several databases.\n',
	);

(key && url ? it : it.skip)(
	'counts and reads one contact',
	async () => {
		const ctx = {
			key,
			options: { url, ...(database ? { database } : {}) },
			db: {},
			$getAccountId: () => Promise.resolve('live-test'),
		} as unknown as OdooContext;
		const count = await createOdooOperation('contacts.count')(ctx, {
			domain: [],
		});
		expect(count).toEqual(expect.any(Number));
		const contacts = await createOdooOperation('contacts.list')(ctx, {
			fields: ['name'],
			limit: 1,
		});
		expect(Array.isArray(contacts)).toBe(true);
	},
	30_000,
);
