import { createCorsair } from 'corsair/core';
import { openverse } from './index';

const live = process.env.OPENVERSE_LIVE === '1';
if (!live)
	process.stderr.write(
		'Skipping Openverse public API tests. Set OPENVERSE_LIVE=1 to run.\n',
	);
(live ? describe : describe.skip)('Openverse live reads', () => {
	const {
		openverse: { api },
	} = createCorsair({
		plugins: [openverse({ permissions: { mode: 'readonly' } })],
	});
	it('images.search', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.images.search({ q: 'piano', page_size: 1 });
		expect(data).toBeDefined();
	}, 30000);
	it('images.get', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.images.get({
			id: 'c9506407-6291-47b6-9faf-30906bd41a87',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('images.related', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.images.related({
			id: 'c9506407-6291-47b6-9faf-30906bd41a87',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('images.sources', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.images.sources({});
		expect(data).toBeDefined();
	}, 30000);
	it('images.oembed', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.images.oembed({
			id: 'c9506407-6291-47b6-9faf-30906bd41a87',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('images.thumbnail', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const id = 'c9506407-6291-47b6-9faf-30906bd41a87';
		const preview = await api.images.thumbnail({ id });
		const full = await api.images.thumbnail({ id, full_size: true });
		expect(preview.contentType).toMatch(/^image\//);
		expect(full.byteLength).toBeGreaterThan(preview.byteLength);
	}, 30000);
	it('audio.thumbnail', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const art = await api.audio.thumbnail({
			id: '51e849a7-5c7c-4296-ba16-f77dcfafd6eb',
		});
		expect(art.contentType).toMatch(/^image\//);
	}, 30000);
	it('audio.search', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.audio.search({ q: 'piano', page_size: 1 });
		expect(data).toBeDefined();
	}, 30000);
	it('audio.get', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.audio.get({
			id: '2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('audio.related', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.audio.related({
			id: '2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae',
		});
		expect(data).toBeDefined();
	}, 30000);
	it('audio.sources', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.audio.sources({});
		expect(data).toBeDefined();
	}, 30000);
	it('audio.waveform', async () => {
		await new Promise((resolve) => setTimeout(resolve, 450));
		const data = await api.audio.waveform({
			id: '2c51e4eb-dbe7-468c-ba6c-d1c85a1b71ae',
		});
		expect(data).toBeDefined();
	}, 30000);
	const key = process.env.OPENVERSE_CLIENT_SECRET,
		clientId = process.env.OPENVERSE_CLIENT_ID;
	(key && clientId ? it : it.skip)(
		'checks authenticated quota',
		async () => {
			const { openverse: connected } = createCorsair({
				plugins: [openverse({ key, clientId })],
			});
			expect((await connected.api.account.rateLimit({})).verified).toEqual(
				expect.any(Boolean),
			);
		},
		30000,
	);
});
