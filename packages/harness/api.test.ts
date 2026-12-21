import { createCorsair } from 'corsair/core';
import { harness } from './index';

const enabled =
	process.env.HARNESS_LIVE === '1' &&
	process.env.HARNESS_API_KEY &&
	process.env.HARNESS_ACCOUNT_ID;
if (!enabled)
	process.stderr.write(
		'Skipping Harness live reads. Set HARNESS_LIVE=1 and HARNESS_API_KEY and HARNESS_ACCOUNT_ID.\n',
	);
(enabled ? it : it.skip)(
	'reads the connected Harness account',
	async () => {
		const {
			harness: { api },
		} = createCorsair({
			plugins: [
				harness({
					key: process.env.HARNESS_API_KEY,
					accountId: process.env.HARNESS_ACCOUNT_ID,
				}),
			],
		});
		const result = await api.projects.list({ pageSize: 1 });
		expect(Array.isArray(result.data.content)).toBe(true);
		const p = result.data.content[0]?.project;
		if (p)
			expect(
				(
					await api.projects.get({
						identifier: p.identifier,
						orgIdentifier: p.orgIdentifier ?? undefined,
					})
				).data.project.identifier === p.identifier,
			).toBe(true);
	},
	60000,
);
