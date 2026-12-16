import type { SimpleLocalizeContext } from './index';
import { createSimpleLocalizeOperation } from './index';

const apiKey = process.env.SIMPLELOCALIZE_API_KEY;

if (!apiKey) {
	process.stderr.write(
		'Skipping SimpleLocalize live test. Set SIMPLELOCALIZE_API_KEY (and SIMPLELOCALIZE_PERSONAL_TOKEN for the Projects API).\n',
	);
}

(apiKey ? describe : describe.skip)('SimpleLocalize live API', () => {
	it("lists the project's languages", async () => {
		const result = await createSimpleLocalizeOperation('languages.list')(
			{
				key: apiKey,
				options: {
					personalAccessToken: process.env.SIMPLELOCALIZE_PERSONAL_TOKEN,
				},
				$getAccountId: async () => 'test-account',
			} as SimpleLocalizeContext,
			{},
		);
		expect(result).toHaveProperty('data');
	});
});
