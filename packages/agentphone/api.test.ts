import { createCorsair } from 'corsair/core';
import { agentphone } from './index';

const key = process.env.AGENTPHONE_API_KEY;
const describeIfKey = key ? describe : describe.skip;

if (!key)
	console.warn('Skipping AgentPhone live tests. Set AGENTPHONE_API_KEY.');

describeIfKey('AgentPhone API', () => {
	const client = createCorsair({ plugins: [agentphone({ key })] }).agentphone;

	it('reads an existing number and its inbox without provisioning or sending', async () => {
		const page = await client.api.numbers.list({ limit: 1 });
		const numberId = page.data?.[0]?.id;
		if (!numberId)
			throw new Error('Live test account needs an existing AgentPhone number');

		const number = await client.api.numbers.get({ numberId });
		expect(number.id === numberId).toBe(true);

		const messages = await client.api.numbers.listMessages({
			numberId,
			limit: 10,
		});
		expect(Array.isArray(messages.data)).toBe(true);
		expect(typeof messages.hasMore).toBe('boolean');

		if (messages.hasMore && messages.nextCursor) {
			const next = await client.api.numbers.listMessages({
				numberId,
				limit: 10,
				cursor: messages.nextCursor,
			});
			expect(Array.isArray(next.data)).toBe(true);
		}
	});

	it('reads agents and account usage', async () => {
		const agents = await client.api.agents.list({ limit: 1 });
		expect(Array.isArray(agents.data)).toBe(true);
		const usage = await client.api.usage.get({});
		expect(typeof usage).toBe('object');
		expect(usage).not.toBeNull();
	});
});
