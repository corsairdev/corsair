import { makeMuralRequest } from './client';
import { MuralEndpointOutputSchemas } from './endpoints/types';

const accessToken = process.env.MURAL_API_KEY;
if (!accessToken)
	console.warn(
		'Skipping Mural live API test: set MURAL_API_KEY to an OAuth access token.',
	);

(accessToken ? it : it.skip)(
	'lists one workspace using a read-only OAuth request',
	async () => {
		// unknown because the live API JSON is untrusted until parsed by the documented response schema.
		const response: unknown = await makeMuralRequest(
			'/workspaces',
			accessToken ?? '',
			{
				method: 'GET',
				query: { limit: 1 },
			},
		);
		MuralEndpointOutputSchemas.getWorkspaces.parse(response);
	},
);
