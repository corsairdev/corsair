import { createCorsair } from 'corsair/core';
import { justcall } from './index';

const enabled = process.env.CORSAIR_PLUGIN_LIVE === '1';
const key = enabled ? process.env.JUSTCALL_API_KEY : undefined;
const secret = enabled ? process.env.JUSTCALL_API_SECRET : undefined;
if (!key || !secret)
	process.stderr.write(
		'Skipping JustCall live tests. Set CORSAIR_PLUGIN_LIVE=1, JUSTCALL_API_KEY and JUSTCALL_API_SECRET to enable.\n',
	);

(key && secret ? describe : describe.skip)('JustCall live API', () => {
	it('lists contacts with authorization', async () => {
		const app = createCorsair({ plugins: [justcall({ key, secret })] });
		await expect(app.justcall.api.contacts.list({})).resolves.toBeDefined();
	});
});
