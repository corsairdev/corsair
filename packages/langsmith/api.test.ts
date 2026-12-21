import { createCorsair } from 'corsair/core';
import { langsmith } from './index';

const enabled =
	process.env.LANGSMITH_LIVE === '1' && process.env.LANGSMITH_API_KEY;
if (!enabled)
	process.stderr.write(
		'Skipping LangSmith live reads. Set LANGSMITH_LIVE=1 and LANGSMITH_API_KEY.\n',
	);
(enabled ? it : it.skip)(
	'reads the connected LangSmith account',
	async () => {
		const {
			langsmith: { api },
		} = createCorsair({
			plugins: [
				langsmith({
					key: process.env.LANGSMITH_API_KEY,
					workspaceId: process.env.LANGSMITH_WORKSPACE_ID,
					region: process.env.LANGSMITH_REGION as
						| 'eu'
						| 'us'
						| 'apac'
						| 'aws'
						| 'azure'
						| undefined,
				}),
			],
		});
		const rows = await api.datasets.list({ limit: 1 });
		expect(Array.isArray(rows)).toBe(true);
		if (rows[0])
			expect(
				(await api.datasets.get({ dataset_id: rows[0].id })).id === rows[0].id,
			).toBe(true);
	},
	60000,
);
