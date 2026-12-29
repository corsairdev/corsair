import type { ElasticsearchContext } from './index';
import { createElasticsearchOperation } from './index';

const key = process.env.ELASTICSEARCH_API_KEY;
const instanceUrl = process.env.ELASTICSEARCH_URL;

if (!key || !instanceUrl)
	process.stderr.write(
		'Skipping Elasticsearch live test. Set ELASTICSEARCH_API_KEY and ELASTICSEARCH_URL.\n',
	);

(key && instanceUrl ? describe : describe.skip)(
	'Elasticsearch REST API',
	() => {
		it('reads cluster info', async () => {
			const result = await createElasticsearchOperation('cluster.info')(
				{
					key,
					options: { instanceUrl },
					$getAccountId: async () => 'test-account',
				} as ElasticsearchContext,
				{},
			);
			expect(result?.version?.number).toBeTruthy();
		});
	},
);
