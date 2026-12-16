import { createCorsair } from 'corsair/core';
import { agiloft } from './index';

const {
	AGILOFT_LIVE,
	AGILOFT_HOST,
	AGILOFT_KNOWLEDGEBASE,
	AGILOFT_CLIENT_ID,
	AGILOFT_CLIENT_SECRET,
} = process.env;
const live =
	AGILOFT_LIVE === '1' &&
	AGILOFT_HOST &&
	AGILOFT_KNOWLEDGEBASE &&
	AGILOFT_CLIENT_ID &&
	AGILOFT_CLIENT_SECRET;
if (!live)
	process.stderr.write(
		'Agiloft live test skipped. Set AGILOFT_LIVE=1 and the host, knowledgebase and client variables to run it.\n',
	);

(live ? describe : describe.skip)('Agiloft live API', () => {
	it('lists the knowledgebase table names', async () => {
		const corsair = createCorsair({
			plugins: [
				agiloft({
					host: AGILOFT_HOST,
					knowledgebase: AGILOFT_KNOWLEDGEBASE,
					clientId: AGILOFT_CLIENT_ID,
					clientSecret: AGILOFT_CLIENT_SECRET,
				}),
			],
		});
		expect(
			await corsair.agiloft.api.tables.list({ skipColumnsInfo: true }),
		).toMatchObject({ success: true });
	});
});
