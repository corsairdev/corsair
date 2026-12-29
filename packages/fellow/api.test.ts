import { fellowOrigin } from './auth';
import { createFellowOperation } from './endpoints';
import type { FellowContext } from './index';

// A Fellow API key and the workspace subdomain (`acme` for acme.fellow.app).
const key = process.env.FELLOW_API_KEY;
const subdomain = process.env.FELLOW_SUBDOMAIN;

if (!key || !subdomain)
	process.stderr.write(
		'Skipping Fellow live test. Set FELLOW_API_KEY and FELLOW_SUBDOMAIN (acme for acme.fellow.app).\n',
	);

(key && subdomain ? it : it.skip)(
	'reads the key owner and one page of notes',
	async () => {
		const ctx = {
			key,
			options: { subdomain },
			db: {},
			$getAccountId: () => Promise.resolve('live-test'),
		} as unknown as FellowContext;
		const me = (await createFellowOperation('me.get')(ctx, {})) as {
			workspace?: { subdomain?: string };
		};
		// Compared as origins: `ACME.fellow.app` configured, `acme` returned.
		expect(fellowOrigin(String(me.workspace?.subdomain))).toBe(
			fellowOrigin(String(subdomain)),
		);
		const notes = await createFellowOperation('notes.list')(ctx, {
			pagination: { page_size: 1 },
		});
		expect(notes).toEqual(
			expect.objectContaining({
				notes: expect.objectContaining({ data: expect.any(Array) }),
			}),
		);
	},
	30_000,
);
