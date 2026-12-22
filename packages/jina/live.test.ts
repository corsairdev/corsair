import { jinaEndpointsNested as jina } from './endpoints';

const key = process.env.JINA_API_KEY;
if (!key) console.warn('JINA_API_KEY is unset. Live calls are skipped.');

(key ? describe : describe.skip)('jina live', () => {
	// Endpoints read only `ctx.key`, so the live calls pass just the key.
	const ctx = { key } as never;

	it('reads a page and reports tokens', async () => {
		const result = await jina.reader.read(ctx, { url: 'https://corsair.dev' });
		expect(result.content.length).toBeGreaterThan(0);
		expect(result.tokens).toBeGreaterThan(0);
	});

	it('searches without page text', async () => {
		const result = await jina.search.search(ctx, {
			q: 'corsair mcp gateway',
			content: false,
		});
		expect(result.results.length).toBeGreaterThan(0);
		expect(result.results[0]?.content).toBeUndefined();
		expect(result.tokens).toBeGreaterThan(0);
	});

	it('embeds and reranks', async () => {
		const embedded = await jina.embeddings.create(ctx, {
			model: 'jina-embeddings-v3',
			input: 'hello world',
		});
		expect(embedded.embeddings[0]?.length).toBeGreaterThan(0);
		const ranked = await jina.rerank.create(ctx, {
			model: 'jina-reranker-v2-base-multilingual',
			query: 'Where is the Eiffel Tower?',
			documents: ['Bananas are yellow.', 'The Eiffel Tower is in Paris.'],
		});
		expect(ranked.results[0]?.index).toBe(1);
	});

	it('lists and gets models', async () => {
		const list = await jina.models.list(ctx, {});
		expect(list.models.length).toBeGreaterThan(0);
		const model = await jina.models.get(ctx, {
			model_id: 'jina-embeddings-v3',
		});
		expect(model.id).toBe('jina-ai/jina-embeddings-v3');
	});

	it("returns Jina's reason for a domain that doesn't resolve", async () => {
		await expect(
			jina.reader.read(ctx, {
				url: 'https://thisdomaindoesnotexist-xyz123.com',
			}),
		).rejects.toMatchObject({
			status: 422,
			message: expect.stringContaining('could not be resolved'),
		});
	});
});
