import { createCorsair } from 'corsair/core';
import { opensearch } from './index';

const {
	OPENSEARCH_SERVER_URL: serverUrl,
	OPENSEARCH_KEY: key,
	OPENSEARCH_USERNAME: username,
} = process.env;
const live = process.env.OPENSEARCH_LIVE_TEST === '1' && serverUrl && key;
if (!live)
	process.stderr.write(
		'Skipping OpenSearch live read. Set OPENSEARCH_LIVE_TEST=1, OPENSEARCH_SERVER_URL and OPENSEARCH_KEY.\n',
	);
(live ? it : it.skip)(
	'reads the secured cluster identity',
	async () => {
		const client = createCorsair({
			plugins: [opensearch({ serverUrl, key, username })],
		});
		expect(
			(await client.opensearch.api.cluster.info({})).version.number,
		).toBeTruthy();
	},
	125000,
);
