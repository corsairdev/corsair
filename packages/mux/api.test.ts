import { createCorsair } from 'corsair/core';
import { mux } from './index';

const tokenId = process.env.MUX_TOKEN_ID;
const tokenSecret = process.env.MUX_TOKEN_SECRET;
const key = tokenId && tokenSecret ? `${tokenId}:${tokenSecret}` : undefined;
if (!key) {
	process.stderr.write(
		'Skipping Mux live tests. Set MUX_TOKEN_ID and MUX_TOKEN_SECRET to run them.\n',
	);
}

(key ? describe : describe.skip)('Mux live', () => {
	it('lists video assets', async () => {
		const api = createCorsair({ plugins: [mux({ key })] }).mux.api;
		const response = await api.assets.list({ limit: 1 });
		expect(Array.isArray(response.data)).toBe(true);
	});
});
