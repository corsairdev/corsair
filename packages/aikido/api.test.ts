import { createCorsair } from 'corsair/core';
import { aikido } from './index';

const { AIKIDO_KEY: key, AIKIDO_CLIENT_ID: clientId } = process.env;
const live = process.env.AIKIDO_LIVE_TEST === '1' && key && clientId;
if (!live)
	process.stderr.write(
		'Skipping Aikido live read. Set AIKIDO_LIVE_TEST=1, AIKIDO_KEY and AIKIDO_CLIENT_ID.\n',
	);
(live ? it : it.skip)(
	'reads the workspace identity',
	async () => {
		const app = createCorsair({ plugins: [aikido({ key, clientId })] });
		expect((await app.aikido.api.workspace.get({})).id).toBeDefined();
	},
	125000,
);
