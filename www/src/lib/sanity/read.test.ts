import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { readWith } from './read';

type Options = { next: { revalidate: number; tags: string[] } };

function reader(answer: () => unknown) {
	const calls: Options[] = [];
	return {
		calls,
		fetch: async (_query: string, _params: unknown, options: Options) => {
			calls.push(options);
			return answer();
		},
	};
}

function failing(statusCode: number) {
	return reader(() => {
		throw Object.assign(new Error('refused'), { statusCode });
	});
}

describe('readWith', () => {
	it('reads only the CDN while building', async () => {
		const api = failing(402);
		const cdn = reader(() => 'post');
		assert.equal(await readWith({ api, cdn, building: true }, 'q'), 'post');
		assert.equal(api.calls.length, 0);
		assert.equal(cdn.calls.length, 1);
	});

	it('reads only the main API on the running site, held for a day', async () => {
		const api = reader(() => 'new post');
		const cdn = reader(() => 'old post');
		assert.equal(
			await readWith({ api, cdn, building: false }, 'q'),
			'new post',
		);
		assert.deepEqual(api.calls, [
			{ next: { revalidate: 86_400, tags: ['blog'] } },
		]);
		assert.equal(cdn.calls.length, 0);
	});

	it('uses the CDN for a minute when the API quota is used up', async () => {
		const api = failing(402);
		const cdn = reader(() => 'post');
		assert.equal(await readWith({ api, cdn, building: false }, 'q'), 'post');
		assert.deepEqual(cdn.calls, [{ next: { revalidate: 60, tags: ['blog'] } }]);
	});

	it('passes on any other error', async () => {
		const api = failing(400);
		const cdn = reader(() => 'post');
		await assert.rejects(readWith({ api, cdn, building: false }, 'q'), {
			statusCode: 400,
		});
		assert.equal(cdn.calls.length, 0);
	});
});
