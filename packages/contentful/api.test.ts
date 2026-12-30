import { createCorsair } from 'corsair/core';
import { contentful } from './index';

const opted = process.env.CONTENTFUL_LIVE === '1';
const management = opted ? process.env.CONTENTFUL_MANAGEMENT_TOKEN : undefined;
const delivery = opted ? process.env.CONTENTFUL_DELIVERY_TOKEN : undefined;
const spaceId = opted ? process.env.CONTENTFUL_SPACE_ID : undefined;
const region = process.env.CONTENTFUL_REGION === 'eu' ? 'eu' : 'us';
if (!management)
	process.stderr.write(
		'Skipping Contentful Management read. Set CONTENTFUL_LIVE=1 and CONTENTFUL_MANAGEMENT_TOKEN.\n',
	);
(management ? it : it.skip)(
	'reads the management user',
	async () => {
		const app = createCorsair({
			plugins: [contentful({ key: management, region })],
		});
		const result = await app.contentful.api.connection.check({});
		expect(result.sys.type).toBe('User');
	},
	35000,
);
if (!delivery || !spaceId)
	process.stderr.write(
		'Skipping Contentful Delivery read. Set CONTENTFUL_LIVE=1, CONTENTFUL_DELIVERY_TOKEN and CONTENTFUL_SPACE_ID.\n',
	);
(delivery && spaceId ? it : it.skip)(
	'reads published entries',
	async () => {
		const app = createCorsair({
			plugins: [
				contentful({ key: delivery, deliverySpaceId: spaceId, region }),
			],
		});
		const result = await app.contentful.api.delivery.entries({
			spaceId: spaceId ?? '',
			environmentId: process.env.CONTENTFUL_ENVIRONMENT_ID || 'master',
			limit: 1,
		});
		expect(Array.isArray(result.items)).toBe(true);
	},
	35000,
);
