import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { cloro } from './index';

// Every operation against cloro, through the client customers use. A full run
// costs about 45 cloro credits. CI skips it.
const key = process.env.CLORO_API_KEY;
if (!key) console.warn('Skipping cloro live tests: CLORO_API_KEY is not set');
const live = key ? describe : describe.skip;

live('cloro live', () => {
	const testDb = createTestDatabase();
	const corsair = createCorsair({
		plugins: [cloro({ key })],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
	});
	const { monitor, tasks, utility } = corsair.cloro.api;

	beforeAll(() => createIntegrationAndAccount(testDb.db, 'cloro', 'default'));
	afterAll(() => testDb.cleanup());

	const country = 'US';
	const prompt = 'best running shoes for flat feet under $150';

	it('utility', async () => {
		expect((await utility.credits({})).remaining).toBeGreaterThan(50);
		expect(await utility.countries({ model: 'meta_ai' })).toContain('US');
		expect(await utility.states({ country })).toContainEqual({
			code: 'CA',
			name: 'California',
		});
	});

	it('chatgpt with shopping', async () => {
		const answer = await monitor.chatgpt({
			prompt,
			country,
			include: { markdown: true, shopping: true, productDetails: true },
		});
		expect(answer.creditsCharged).toBeGreaterThanOrEqual(5);
		expect([answer.result].flat()[0]?.text).toBeTruthy();
	}, 300_000);

	it('gemini', async () => {
		const answer = await monitor.gemini({ prompt, country });
		expect(answer.creditsCharged).toBe(4);
		expect(answer.result.text).toBeTruthy();
	}, 300_000);

	it('googleAiMode', async () => {
		const answer = await monitor.googleAiMode({ prompt, country });
		expect(answer.creditsCharged).toBe(4);
		expect(answer.result.text).toBeTruthy();
	}, 300_000);

	it('googleSearch, then its product and redirect link', async () => {
		const { result, creditsCharged } = await monitor.googleSearch({
			query: 'buy running shoes',
			country,
			include: { aioverview: true, paaAioverview: true },
		});
		expect(creditsCharged).toBe(5);
		const organic = result.organicResults ?? [];
		expect(organic.length).toBeGreaterThan(0);

		const token = [
			...(result.shoppingCards ?? []),
			...(result.aioverview?.inlineProducts ?? []),
		].find((card) => card.productResultToken)?.productResultToken;
		const redirect = organic.find((item) => item.redirectLink)?.redirectLink;
		if (!token || !redirect) {
			throw new Error('Google returned no product token or redirect link');
		}
		const product = await monitor.googleProduct({ productResultToken: token });
		expect(product.creditsCharged).toBe(1);
		expect(product.result.productResults?.[0]?.title).toBeTruthy();

		const link = await utility.resolveGoogleLink({ url: redirect });
		expect(link.creditsCharged).toBe(0.1);
		expect(link.url).toMatch(/^https?:\/\//);
	}, 300_000);

	it('googleNews', async () => {
		const answer = await monitor.googleNews({ query: 'Stripe', country });
		expect(answer.creditsCharged).toBe(3);
		expect(answer.result.newsResults?.length).toBeGreaterThan(0);
	}, 300_000);

	it('bingSearch', async () => {
		const answer = await monitor.bingSearch({
			query: 'best running shoes',
			country,
			include: { aioverview: true },
		});
		expect(answer.creditsCharged).toBeGreaterThanOrEqual(3);
		expect(answer.result.organicResults?.length).toBeGreaterThan(0);
	}, 300_000);

	it('bingAiMode', async () => {
		const answer = await monitor.bingAiMode({ prompt, country });
		expect(answer.creditsCharged).toBe(4);
		expect(answer.result.text).toBeTruthy();
	}, 300_000);

	it('metaAi', async () => {
		const answer = await monitor.metaAi({
			prompt: 'What does the company Stripe do?',
			country,
		});
		expect(answer.creditsCharged).toBe(4);
		expect(answer.result.text).toBeTruthy();
	}, 300_000);

	it('tasks: create, batch, get and queueStatus', async () => {
		const news = {
			taskType: 'GOOGLE_NEWS',
			payload: { query: 'Stripe', country },
		} as const;
		const { task } = await tasks.create(news);
		expect(task.status).toBe('QUEUED');

		let last = await tasks.get({ taskId: task.id });
		for (let i = 0; i < 60 && !/COMPLETED|FAILED/.test(last.task.status); i++) {
			await new Promise((resolve) => setTimeout(resolve, 3_000));
			last = await tasks.get({ taskId: task.id });
		}
		expect(last.task.status).toBe('COMPLETED');
		expect(last.credits?.creditsCharged).toBe(3);
		expect(last.response).toHaveProperty('newsResults');

		const batch = await tasks.createBatch({ tasks: [news] });
		expect(batch.summary).toMatchObject({ total: 1, succeeded: 1, failed: 0 });
		expect((await tasks.queueStatus({})).concurrency?.max).toBeGreaterThan(0);
	}, 300_000);

	// Removes every queued task of the account, not only this test's, so it
	// needs its own opt-in and an account nothing else uses.
	const itClears = process.env.CLORO_TEST_CLEAR_QUEUE === '1' ? it : it.skip;
	itClears(
		'tasks.clearQueue empties the account queue',
		async () => {
			expect((await tasks.clearQueue({})).success).toBe(true);
		},
		60_000,
	);

	it('says why a request was refused', async () => {
		await expect(
			monitor.googleSearch({ query: 'stripe', country, pages: 5 }),
		).rejects.toThrow(/pages: Google/);
	});
});
