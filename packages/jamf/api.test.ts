import { createCorsair } from 'corsair/core';
import { jamf } from './index';

const instanceUrl = process.env.JAMF_INSTANCE_URL;
const clientId = process.env.JAMF_CLIENT_ID;
const clientSecret = process.env.JAMF_CLIENT_SECRET;
const configured = Boolean(instanceUrl && clientId && clientSecret);

if (!configured) {
	process.stderr.write(
		'Skipping Jamf Pro live tests. Set JAMF_INSTANCE_URL, JAMF_CLIENT_ID and JAMF_CLIENT_SECRET to enable them.\n',
	);
}

(configured ? describe : describe.skip)('Jamf Pro live API', () => {
	it('returns the installed version', async () => {
		const corsair = createCorsair({
			plugins: [jamf({ instanceUrl, clientId, clientSecret })],
		});
		expect(await corsair.jamf.api.version.get({})).toEqual(
			expect.objectContaining({ version: expect.any(String) }),
		);
	});
});
