import type { AxiomContext } from './index';
import { createAxiomOperation } from './index';

const key = process.env.AXIOM_API_KEY;
const edgeRegion =
	process.env.AXIOM_EDGE_REGION === 'eu-central-1'
		? 'eu-central-1'
		: 'us-east-1';

if (!key)
	process.stderr.write('Skipping Axiom live test. Set AXIOM_API_KEY.\n');

(key ? describe : describe.skip)('Axiom live API', () => {
	it('lists the datasets the API token can read', async () => {
		const result = await createAxiomOperation('datasets.list')(
			{
				key,
				options: { edgeRegion },
				$getAccountId: async () => 'test-account',
			} as AxiomContext,
			{},
		);
		expect(result).toBeInstanceOf(Array);
	});
});
