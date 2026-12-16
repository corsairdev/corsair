import { dictionary } from '.';

const ready = Boolean(process.env.DICTIONARY_API_KEY?.trim());

if (!ready) {
	console.warn('DICTIONARY_API_KEY is unset; skipping the live call');
}

(ready ? describe : describe.skip)('dictionary live', () => {
	it('looks up hello', async () => {
		const liveKey = process.env.DICTIONARY_API_KEY?.trim();
		if (!liveKey) throw new Error('DICTIONARY_API_KEY is unset');
		const plugin = dictionary({ key: liveKey });
		if (!plugin.endpoints) throw new Error('missing endpoints');
		const result = await plugin.endpoints.words.define(
			{ key: liveKey, options: {} } as never,
			{ word: 'hello' },
		);
		expect(result.entries.length + result.suggestions.length).toBeGreaterThan(
			0,
		);
	});
});
