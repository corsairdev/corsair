import { createCorsair } from 'corsair/core';
import { martllm } from './index';
import { smoke } from './smoke';

const key = process.env.MARTLLM_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping MartLLM live test. Set MARTLLM_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('MartLLM live API', () => {
	it('reads the balance through a stored account', async () => {
		if (!key) throw new Error('Missing MartLLM test key');
		const balance = await smoke(key);
		expect(typeof balance.available_usd).toBe('number');
	}, 65000);

	it('lists video models and prices a request without spending anything', async () => {
		if (!key) throw new Error('Missing MartLLM test key');
		const { api } = createCorsair({ plugins: [martllm({ key })] }).martllm;
		const models = await api.models.list({ type: 'video' });
		expect(models.data.length).toBeGreaterThan(0);
		const quote = await api.quotes.create({
			model: 'vidu/viduq3-turbo-text-to-video',
			prompt: 'a red ball bouncing on green grass',
			duration_seconds: 5,
		});
		expect(quote.cost_usd).toBeGreaterThan(0);
		expect(quote.max_cost_usd).toBeGreaterThanOrEqual(quote.cost_usd);
	}, 65000);
});
