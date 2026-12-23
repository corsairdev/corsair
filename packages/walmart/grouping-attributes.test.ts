import { createCorsair } from 'corsair/core';
import { walmart } from './index';

// David's feedback (fb_a9d2e668): items.list refused a live reply because
// variantGroupInfo.groupingAttributes came back as an array, where Walmart's
// spec documents one object.
const item = (groupingAttributes: unknown) => ({
	ItemResponse: [
		{
			sku: 'MUG-BLUE',
			variantGroupId: 'MUG',
			variantGroupInfo: { isPrimary: true, groupingAttributes },
		},
	],
	totalItems: 1,
});

describe('Walmart variantGroupInfo.groupingAttributes', () => {
	afterEach(() => jest.restoreAllMocks());

	it.each([
		[
			'the array the live API returns',
			[
				{ name: 'color', value: 'Blue' },
				{ name: 'size', value: '12 oz' },
			],
		],
		['the single object the spec documents', { name: 'color', value: 'Blue' }],
	])('accepts %s on items.list', async (_label, groupingAttributes) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json(item(groupingAttributes)));
		const c = createCorsair({
			plugins: [walmart({ accessToken: 'mock-token' })],
		});
		const result = await c.walmart.api.items.list({ limit: '1' });
		expect(JSON.stringify(result)).toContain('"groupingAttributes"');
	});
});
