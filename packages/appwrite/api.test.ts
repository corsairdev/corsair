import { smoke } from './smoke';

const key = process.env.APPWRITE_API_KEY;
const project = process.env.APPWRITE_PROJECT_ID,
	region = process.env.APPWRITE_REGION;
if (!key || !project || !region)
	process.stderr.write(
		'Skipping Appwrite live test. Set APPWRITE_API_KEY, APPWRITE_PROJECT_ID and APPWRITE_REGION to enable it.\n',
	);
(key && project && region ? describe : describe.skip)(
	'Appwrite live API',
	() => {
		it('reads through a temporary stored account', async () => {
			if (!key || !project || !region)
				throw new Error('Missing Appwrite test key');
			expect(await smoke(key, project, region)).toBeDefined();
		}, 65000);
	},
);
