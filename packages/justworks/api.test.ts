import { createCorsair } from 'corsair/core';
import { justworks } from './index';

const { JUSTWORKS_LIVE, JUSTWORKS_ACCESS_TOKEN, JUSTWORKS_ENVIRONMENT } =
	process.env;
const enabled = JUSTWORKS_LIVE === '1' && JUSTWORKS_ACCESS_TOKEN;
if (!enabled)
	process.stderr.write(
		'Skipping Justworks live tests. Set JUSTWORKS_LIVE, JUSTWORKS_ACCESS_TOKEN and optionally JUSTWORKS_ENVIRONMENT=tour to enable them.\n',
	);

(enabled ? describe : describe.skip)('Justworks live API', () => {
	it('gets the active company', async () => {
		const corsair = createCorsair({
			plugins: [
				justworks({
					key: JUSTWORKS_ACCESS_TOKEN,
					environment: JUSTWORKS_ENVIRONMENT === 'tour' ? 'tour' : 'production',
				}),
			],
		});
		await expect(corsair.justworks.api.company.get({})).resolves.toBeDefined();
	});
});
