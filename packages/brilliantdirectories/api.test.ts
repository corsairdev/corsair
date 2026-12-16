import { createCorsair } from 'corsair/core';
import { brilliantdirectories } from './index';

const key = process.env.BRILLIANTDIRECTORIES_API_KEY;
const siteUrl = process.env.BRILLIANTDIRECTORIES_SITE_URL;

if (!key || !siteUrl)
	process.stderr.write(
		'Skipping Brilliant Directories live tests. Set BRILLIANTDIRECTORIES_API_KEY and BRILLIANTDIRECTORIES_SITE_URL to enable them.\n',
	);

(key && siteUrl ? describe : describe.skip)(
	'Brilliant Directories live API',
	() => {
		it('returns documented data', async () => {
			const corsair = createCorsair({
				plugins: [brilliantdirectories({ key, siteUrl })],
			});
			const result = await corsair.brilliantdirectories.api.users.list({
				limit: 1,
			});
			expect(result.status).toBeDefined();
		});
	},
);
