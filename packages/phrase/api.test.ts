import type { PhraseContext } from './index';
import { createPhraseOperation } from './index';

const token = process.env.PHRASE_ACCESS_TOKEN;
const dataCenter = process.env.PHRASE_DATA_CENTER === 'us' ? 'us' : 'eu';

if (!token) {
	process.stderr.write(
		'Skipping Phrase live test. Set PHRASE_ACCESS_TOKEN (and PHRASE_DATA_CENTER for the US data center).\n',
	);
}

(token ? describe : describe.skip)('Phrase live API', () => {
	it('lists the projects the access token can see', async () => {
		const result = await createPhraseOperation('projects.list')(
			{
				key: token,
				options: { dataCenter },
				$getAccountId: async () => 'test-account',
			} as PhraseContext,
			{},
		);
		expect(result).toBeInstanceOf(Array);
	});
});
