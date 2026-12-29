import { createCorsair } from 'corsair/core';
import { vincere } from './index';

const key = process.env.VINCERE_API_KEY;
const tenant = process.env.VINCERE_TENANT;
const clientId = process.env.VINCERE_CLIENT_ID;
const refreshToken = process.env.VINCERE_REFRESH_TOKEN;
const id = Number(process.env.VINCERE_CANDIDATE_ID);
const enabled = Boolean(
	key && tenant && clientId && refreshToken && Number.isInteger(id) && id > 0,
);
if (!enabled)
	process.stderr.write(
		'Skipping Vincere live tests. Set VINCERE_API_KEY, VINCERE_TENANT, VINCERE_CLIENT_ID, VINCERE_REFRESH_TOKEN, and VINCERE_CANDIDATE_ID.\n',
	);

(enabled ? describe : describe.skip)('Vincere live API', () => {
	it('gets the chosen candidate record', async () => {
		const corsair = createCorsair({
			plugins: [vincere({ key, tenant, clientId, refreshToken })],
		});
		const candidate = await corsair.vincere.api.candidates.get({ id });
		expect(candidate.id).toBe(id);
	});
});
