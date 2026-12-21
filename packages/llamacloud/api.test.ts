import { createCorsair } from 'corsair/core';
import { llamacloud } from './index';

const enabled =
	process.env.LLAMACLOUD_LIVE === '1' && process.env.LLAMA_CLOUD_API_KEY;
if (!enabled)
	process.stderr.write(
		'Skipping LlamaCloud live reads. Set LLAMACLOUD_LIVE=1 and LLAMA_CLOUD_API_KEY.\n',
	);
(enabled ? it : it.skip)(
	'reads the connected LlamaCloud account',
	async () => {
		const {
			llamacloud: { api },
		} = createCorsair({
			plugins: [
				llamacloud({
					key: process.env.LLAMA_CLOUD_API_KEY,
					region: process.env.LLAMA_CLOUD_REGION as 'us' | 'eu' | undefined,
				}),
			],
		});
		const result = await api.projects.list({ page_size: 1 });
		expect(Array.isArray(result.items)).toBe(true);
		const project = result.items[0];
		if (project)
			expect(
				(await api.projects.get({ project_id: project.id })).id === project.id,
			).toBe(true);
	},
	60000,
);
