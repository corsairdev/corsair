import type { FilesComContext } from './index';
import { createFilesComOperation } from './index';

const key = process.env.FILESCOM_API_KEY;
const subdomain = process.env.FILESCOM_SUBDOMAIN;
if (!key)
	process.stderr.write(
		'Skipping the live Files.com suite. Set FILESCOM_API_KEY. FILESCOM_SUBDOMAIN is optional.\n',
	);

(key ? describe : describe.skip)('Files.com live API', () => {
	it('reads scoped metadata about the current API credential', async () => {
		const result = await createFilesComOperation('apiKeys.getCurrent')(
			{
				key,
				options: { subdomain },
				$getAccountId: async () => 'live-account',
			} as FilesComContext,
			{},
		);
		expect(result?.id).toBeDefined();
	});
});
