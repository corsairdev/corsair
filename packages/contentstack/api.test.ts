import { createCorsair } from 'corsair/core';
import { regionSchema } from './config';
import { contentstack } from './index';

const enabled = process.env.CORSAIR_PLUGIN_LIVE === '1';
const key = enabled ? process.env.CONTENTSTACK_MANAGEMENT_TOKEN : undefined;
const stackKey = enabled ? process.env.CONTENTSTACK_STACK_API_KEY : undefined;
const region = regionSchema.parse(
	enabled ? (process.env.CONTENTSTACK_REGION ?? 'aws-na') : 'aws-na',
);
if (!key || !stackKey)
	process.stderr.write(
		'Skipping Contentstack live tests. Set CORSAIR_PLUGIN_LIVE=1, CONTENTSTACK_MANAGEMENT_TOKEN and CONTENTSTACK_STACK_API_KEY.\n',
	);

(key && stackKey ? describe : describe.skip)('Contentstack live API', () => {
	it('lists stack content types', async () => {
		const corsair = createCorsair({
			plugins: [contentstack({ key, stackKey, region })],
		});
		const result = await corsair.contentstack.api.contentTypes.list({
			limit: 1,
		});
		expect(result).toEqual(
			expect.objectContaining({ content_types: expect.any(Array) }),
		);
	});
});
