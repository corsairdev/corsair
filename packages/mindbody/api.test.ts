// Live Mindbody reads against a site (the public sandbox is -99). Needs MINDBODY_API_KEY and
// MINDBODY_SITE_ID; MINDBODY_STAFF_USERNAME and MINDBODY_STAFF_PASSWORD add the staff-only reads.
// Skips with a warning without them.
import { clearMindbodyStaffTokens } from './client';
import { createMindbodyOperation } from './endpoints';
import type { MindbodyContext } from './index';

const key = process.env.MINDBODY_API_KEY;
const siteId = process.env.MINDBODY_SITE_ID;
const staffUsername = process.env.MINDBODY_STAFF_USERNAME;
const staffPassword = process.env.MINDBODY_STAFF_PASSWORD;
const live = Boolean(key && siteId);
const staff = live && Boolean(staffUsername && staffPassword);

if (!live) {
	process.stderr.write(
		'Skipping live Mindbody integration test. Set MINDBODY_API_KEY and MINDBODY_SITE_ID (and MINDBODY_STAFF_USERNAME, MINDBODY_STAFF_PASSWORD).\n',
	);
}

function context(withStaff: boolean): MindbodyContext {
	return {
		key: JSON.stringify({
			key,
			siteId,
			...(withStaff ? { staffUsername, staffPassword } : {}),
		}),
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as MindbodyContext;
}

afterAll(() => clearMindbodyStaffTokens());

(live ? it : it.skip)(
	'reads the site, its locations and a week of classes',
	async () => {
		const sites = await createMindbodyOperation('sites.list')(context(false), {
			siteIds: [Number(siteId)],
		});
		expect(sites.Sites?.[0]?.Id).toBe(Number(siteId));
		const locations = await createMindbodyOperation('sites.listLocations')(
			context(false),
			{},
		);
		expect(Array.isArray(locations.Locations)).toBe(true);
		const start = new Date();
		const end = new Date(start.getTime() + 7 * 86_400_000);
		const classes = await createMindbodyOperation('classes.list')(
			context(false),
			{
				startDateTime: start.toISOString().slice(0, 10),
				endDateTime: end.toISOString().slice(0, 10),
				limit: 5,
			},
		);
		expect(Array.isArray(classes.Classes)).toBe(true);
	},
	60_000,
);

(staff ? it : it.skip)(
	'reads clients and staff with a staff user token',
	async () => {
		const clients = await createMindbodyOperation('clients.list')(
			context(true),
			{ limit: 2 },
		);
		expect(Array.isArray(clients.Clients)).toBe(true);
		for (const client of clients.Clients ?? []) {
			expect(JSON.stringify(client)).not.toContain('"CardNumber"');
		}
		const members = await createMindbodyOperation('staff.list')(context(true), {
			limit: 2,
		});
		expect(Array.isArray(members.StaffMembers)).toBe(true);
	},
	60_000,
);
