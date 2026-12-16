import { llmwhisperer } from '.';

const key = process.env.LLMWHISPERER_API_KEY?.trim();

if (!key) {
	console.warn('LLMWHISPERER_API_KEY is unset; skipping the live usage call');
}

(key ? describe : describe.skip)('llmwhisperer live', () => {
	it('reads usage info', async () => {
		const liveKey = process.env.LLMWHISPERER_API_KEY?.trim();
		if (!liveKey) throw new Error('LLMWHISPERER_API_KEY is unset');
		const plugin = llmwhisperer({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const result = await plugin.endpoints.usage.get(
			{ key: liveKey, options: {} } as never,
			{},
		);
		expect(
			result.subscription_plan === undefined ||
				typeof result.subscription_plan === 'string',
		).toBe(true);
	});
});
