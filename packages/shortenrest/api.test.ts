import { createCorsair } from 'corsair/core';
import { shortenrest } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.SHORTENREST_API_KEY
		: undefined;

if (!key) {
	process.stderr.write(
		'Skipping Shorten.REST live tests. Set CORSAIR_PLUGIN_LIVE=1 and SHORTENREST_API_KEY to enable.\n',
	);
}

(key ? describe : describe.skip)('Shorten.REST live API', () => {
	it('lists aliases on the default domain', async () => {
		const app = createCorsair({ plugins: [shortenrest({ key })] });
		const page = await app.shortenrest.api.aliases.list({ limit: 1 });
		expect(page).toEqual(
			expect.objectContaining({ aliases: expect.any(Array) }),
		);
	});
});
