import { createCorsair } from 'corsair';
import { baseten } from './index';

const key = process.env.BASETEN_API_KEY;
const runLive = process.env.CORSAIR_RUN_LIVE === '1';

function client(key: string | undefined) {
	return createCorsair({
		encryptDataAtRest: false,
		plugins: [baseten({ key })],
	}).baseten.api;
}

if (!runLive || !key) {
	console.warn(
		'Set CORSAIR_RUN_LIVE=1 and BASETEN_API_KEY to run the authenticated Baseten tests.',
	);
}

const unauthenticated = runLive ? it : it.skip;
const authenticated = runLive && key ? it : it.skip;

unauthenticated('recognizes the Baseten authentication boundary', async () => {
	await expect(
		client('corsair-invalid-test-key').models.list({}),
	).rejects.toMatchObject({ status: 401 });
});

authenticated(
	'lists real models and walks an existing deployment when available',
	async () => {
		const api = client(key);
		const { models } = await api.models.list({});
		expect(models).toEqual(expect.any(Array));

		const first = models[0];
		if (first) {
			const model = await api.models.get({ modelId: first.id });
			expect(model.id).toBe(first.id);
			const { deployments } = await api.deployments.list({ modelId: model.id });
			expect(deployments).toEqual(expect.any(Array));
			const deployment = deployments[0];
			if (deployment) {
				const result = await api.deployments.get({
					modelId: model.id,
					deploymentId: deployment.id,
				});
				expect(result.id).toBe(deployment.id);
			}
		}
	},
);

authenticated('reads a page of the real Model API catalog', async () => {
	const result = await client(key).modelApis.list({ limit: 1 });
	expect(result.items.length).toBeLessThanOrEqual(1);
	expect(result.pagination.has_more).toEqual(expect.any(Boolean));
});
