import { voyageEndpointsNested as endpoints } from './endpoints';

const key = process.env.VOYAGE_API_KEY;
if (!key) console.warn('VOYAGE_API_KEY is unset. Live calls are skipped.');

(key ? describe : describe.skip)('voyage live', () => {
	// Endpoints read only `ctx.key`, so the live calls pass just the key.
	it('embeds a sentence into one vector', async () => {
		const result = await endpoints.embed.create({ key } as never, {
			model: 'voyage-3.5',
			input: 'hello world',
			input_type: 'query',
		});
		expect(result.embeddings).toHaveLength(1);
		expect(result.embeddings[0]?.length).toBeGreaterThan(0);
		expect(result.tokens).toBeGreaterThan(0);
	});

	it('reranks documents', async () => {
		const result = await endpoints.rerank.create({ key } as never, {
			model: 'rerank-2.5',
			query: 'Where is the Eiffel Tower?',
			documents: ['Bananas are yellow.', 'The Eiffel Tower is in Paris.'],
		});
		expect(result.results[0]?.index).toBe(1);
	});

	it("returns Voyage's reason for a bad model", async () => {
		await expect(
			endpoints.embed.create({ key } as never, {
				model: 'no-such-model',
				input: 'hello',
			}),
		).rejects.toMatchObject({
			status: 400,
			message: expect.stringContaining('not supported'),
		});
	});
});
