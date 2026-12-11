import { makeMXTechnologiesRequest } from './client';
import { MXTechnologiesEndpointOutputSchemas } from './endpoints/types';

const clientId = process.env.MXTECHNOLOGIES_CLIENT_ID;
const apiKey = process.env.MXTECHNOLOGIES_API_KEY;
const liveCredentials =
	clientId && apiKey ? JSON.stringify({ clientId, apiKey }) : undefined;
const environment =
	process.env.MXTECHNOLOGIES_ENVIRONMENT === 'production'
		? 'production'
		: 'integration';

if (!liveCredentials) {
	console.warn(
		'Skipping MX live smoke test; set MXTECHNOLOGIES_CLIENT_ID and MXTECHNOLOGIES_API_KEY to enable it.',
	);
}

const liveTest = liveCredentials ? test : test.skip;
liveTest('read-only live smoke: list MX institutions', async () => {
	if (!liveCredentials) return;

	const result = await makeMXTechnologiesRequest(
		'/institutions',
		liveCredentials,
		{ method: 'GET', environment, query: { records_per_page: 10 } },
	);
	MXTechnologiesEndpointOutputSchemas.institutionsListInstitutions.parse(
		result,
	);
});
