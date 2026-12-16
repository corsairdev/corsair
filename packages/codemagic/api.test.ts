import type { CodemagicContext } from './index';
import { createCodemagicOperation } from './index';

const apiKey = process.env.CODEMAGIC_API_KEY;

if (!apiKey) {
	process.stderr.write(
		'Skipping Codemagic live test. Set CODEMAGIC_API_KEY.\n',
	);
}

(apiKey ? describe : describe.skip)('Codemagic live API', () => {
	it('reads the user the token belongs to', async () => {
		const result = await createCodemagicOperation('user.get')(
			{
				key: apiKey,
				options: {},
				$getAccountId: async () => 'test-account',
			} as CodemagicContext,
			{},
		);
		expect(result).toHaveProperty('data.id');
	});
});
