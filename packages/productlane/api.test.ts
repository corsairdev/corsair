import { makeProductlaneRequest } from './client';
import { ProductlaneEndpointContracts } from './endpoints/types';

const apiKey = process.env.PRODUCTLANE_API_KEY;
if (!apiKey)
	console.warn(
		'Skipping Productlane live API smoke: PRODUCTLANE_API_KEY is not set.',
	);
const liveTest = apiKey ? it : it.skip;

liveTest(
	'reads the authenticated identity using a configured v2 key',
	async () => {
		if (!apiKey) return;
		// `unknown` because the provider response is untrusted until the identity schema parses it.
		const response: unknown = await makeProductlaneRequest('/me', apiKey);
		const identity =
			ProductlaneEndpointContracts[
				'meta.getAuthenticatedIdentity'
			].output.parse(response);
		expect(identity.workspace_id).toBeTruthy();
		expect(identity.api_key_id).toBeTruthy();
	},
);
