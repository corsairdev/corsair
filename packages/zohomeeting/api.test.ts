import { createCorsair } from 'corsair';
import type { ZohoMeetingRegion } from './index';
import { zohomeeting } from './index';

const key = process.env.ZOHO_MEETING_ACCESS_TOKEN;
const organizationName = process.env.ZOHO_MEETING_ORGANIZATION_NAME;
if (!key || !organizationName) {
	process.stderr.write(
		'api.test.ts: Skipping Zoho Meeting live tests. Set ZOHO_MEETING_ACCESS_TOKEN and ZOHO_MEETING_ORGANIZATION_NAME.\n',
	);
}

(key && organizationName ? describe : describe.skip)(
	'Zoho Meeting live API',
	() => {
		it('retrieves the signed-in user and organization', async () => {
			const corsair = createCorsair({
				plugins: [
					zohomeeting({
						key,
						region: process.env.ZOHO_MEETING_REGION as
							| ZohoMeetingRegion
							| undefined,
					}),
				],
			});
			await expect(
				corsair.zohomeeting.api.users.me({
					organizationName: organizationName ?? '',
				}),
			).resolves.toMatchObject({ userDetails: { zsoid: expect.anything() } });
		});
	},
);
