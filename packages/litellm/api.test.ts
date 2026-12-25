import { createCorsair } from 'corsair/core';
import { litellm } from './index';

const baseUrl = process.env.LITELLM_BASE_URL;
const key = process.env.LITELLM_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the LiteLLM live check. Set LITELLM_BASE_URL, LITELLM_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [litellm({ baseUrl, key })] });
		expect(await app.litellm.api.models.list({})).toBeDefined();
	},
	65_000,
);
