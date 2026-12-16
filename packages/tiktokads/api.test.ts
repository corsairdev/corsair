import { createCorsair } from 'corsair/core';
import { tiktokads } from './index';

const key = process.env.TIKTOK_ADS_ACCESS_TOKEN;
if (!key) {
	process.stderr.write(
		'Skipping TikTok Ads live tests. Set TIKTOK_ADS_ACCESS_TOKEN to run them.\n',
	);
}

(key ? describe : describe.skip)('TikTok Ads live', () => {
	it('reads the ad accounts the token can reach', async () => {
		const api = createCorsair({ plugins: [tiktokads({ key })] }).tiktokads.api;
		const result = await api.advertisers.getInfo({
			advertiser_ids: ['7012345678901234567'],
		});
		expect(result).toBeDefined();
	});
});
