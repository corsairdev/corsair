import { createCorsair } from 'corsair/core';
import { agentline } from './index';

const key = process.env.AGENTLINE_API_KEY;
const live = process.env.AGENTLINE_LIVE === '1' && key;
if (!live)
	process.stderr.write(
		'Skipping AgentLine live tests. Set AGENTLINE_LIVE=1 and AGENTLINE_API_KEY to enable them.\n',
	);
(live ? describe : describe.skip)('AgentLine live API', () => {
	it('reads the account balance', async () => {
		const corsair = createCorsair({ plugins: [agentline({ key })] });
		expect(await corsair.agentline.api.billing.getBalance({})).toBeDefined();
	});
});
