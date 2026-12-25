import { createCorsair } from 'corsair/core';
import { langflow } from './index';

const baseUrl = process.env.LANGFLOW_BASE_URL;
const key = process.env.LANGFLOW_API_KEY;
const enabled = baseUrl && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Langflow live check. Set LANGFLOW_BASE_URL, LANGFLOW_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [langflow({ baseUrl, key })] });
		expect(await app.langflow.api.account.get({})).toBeDefined();
	},
	65_000,
);
