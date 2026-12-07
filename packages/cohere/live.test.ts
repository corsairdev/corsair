import { cohereEndpointsNested as endpoints } from './endpoints';

const key = process.env.COHERE_API_KEY;
if (!key) console.warn('COHERE_API_KEY is unset. Live calls are skipped.');

(key ? describe : describe.skip)('cohere live', () => {
	// Endpoints read only `ctx.key`, so the live calls pass just the key.

	it('embeds two sentences, one vector each', async () => {
		const result = await endpoints.embed.create({ key } as never, {
			model: 'embed-v4.0',
			input_type: 'search_query',
			texts: ['hello', 'world'],
		});
		expect(result.embeddings).toHaveLength(2);
		expect(result.embeddings[0]?.length).toBeGreaterThan(0);
		expect(result.tokens).toBeGreaterThan(0);
	});

	it('reranks documents and reports search units', async () => {
		const result = await endpoints.rerank.create({ key } as never, {
			model: 'rerank-v3.5',
			query: 'Where is the Eiffel Tower?',
			documents: ['Bananas are yellow.', 'The Eiffel Tower is in Paris.'],
		});
		expect(result.results[0]?.index).toBe(1);
		expect(result.search_units).toBe(1);
	});

	it("returns Cohere's reason for a bad model", async () => {
		await expect(
			endpoints.embed.create({ key } as never, {
				model: 'no-such-model',
				input_type: 'search_query',
				texts: ['hello'],
			}),
		).rejects.toMatchObject({
			status: 404,
			message: expect.stringContaining('not found'),
		});
	});
});
