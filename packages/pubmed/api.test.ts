import { createCorsair } from 'corsair/core';
import { pubmed } from './index';

const enabled = process.env.PUBMED_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping live public PubMed reads. Set PUBMED_LIVE=1 to run them.\n',
	);
(enabled ? describe : describe.skip)(
	'PubMed live public reads through Corsair',
	() => {
		const {
			pubmed: { api },
		} = createCorsair({
			plugins: [pubmed({ permissions: { mode: 'readonly' } })],
		});
		it('reads PubMed fields', async () => {
			expect((await api.database.info({})).einforesult.dbinfo[0]?.dbname).toBe(
				'pubmed',
			);
		}, 65000);
	},
);
