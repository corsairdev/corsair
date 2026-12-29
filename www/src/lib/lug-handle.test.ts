import assert from 'node:assert/strict';
import { afterEach, before, describe, it } from 'node:test';

import { readLugHandleAnswer } from './lug-handle';

let GET: typeof import('../app/api/lug-handle/route').GET;
let claimHandle: typeof import('@/components/site/home/claim').claimHandle;
before(async () => {
	({ GET } = await import('../app/api/lug-handle/route'));
	({ claimHandle } = await import('@/components/site/home/claim'));
});

describe('readLugHandleAnswer', () => {
	it('keeps the fields the page shows', () => {
		assert.deepEqual(readLugHandleAnswer({ available: true, extra: 1 }), {
			available: true,
		});
		assert.deepEqual(
			readLugHandleAnswer({
				available: false,
				reason: 'taken',
				suggestion: 'pranay2',
			}),
			{ available: false, reason: 'taken', suggestion: 'pranay2' },
		);
	});

	it('drops a malformed suggestion and rejects unknown answers', () => {
		assert.deepEqual(
			readLugHandleAnswer({
				available: false,
				reason: 'taken',
				suggestion: '<b>x',
			}),
			{ available: false, reason: 'taken' },
		);
		assert.equal(
			readLugHandleAnswer({ available: false, reason: 'nope' }),
			null,
		);
		assert.equal(readLugHandleAnswer({ error: 'unconfigured' }), null);
		assert.equal(readLugHandleAnswer(null), null);
	});
});

// Swap fetch for one that answers from `reply`, recording each URL asked.
const stubFetch = (reply: (url: string) => Promise<Response>) => {
	const asked: string[] = [];
	globalThis.fetch = Object.assign(
		(input: string | URL | Request) => {
			asked.push(String(input));
			return reply(String(input));
		},
		{ preconnect: () => {} },
	) as typeof fetch;
	return asked;
};

describe('GET /api/lug-handle', () => {
	const realFetch = globalThis.fetch;
	afterEach(() => {
		globalThis.fetch = realFetch;
	});

	const ask = (handle: string) =>
		GET(new Request(`http://localhost/api/lug-handle?handle=${handle}`));

	it('answers bad and reserved names without asking lug.dev', async () => {
		const asked = stubFetch(async () => Response.json({}));
		assert.deepEqual(await (await ask('Bad_Name')).json(), {
			available: false,
			reason: 'format',
		});
		assert.deepEqual(await (await ask('admin')).json(), {
			available: false,
			reason: 'reserved',
		});
		assert.deepEqual(asked, []);
	});

	it("passes lug.dev's answer through", async () => {
		const asked = stubFetch(async () =>
			Response.json({
				available: false,
				reason: 'taken',
				suggestion: 'pranay2',
			}),
		);
		const res = await ask('pranay');
		assert.equal(res.status, 200);
		assert.deepEqual(await res.json(), {
			available: false,
			reason: 'taken',
			suggestion: 'pranay2',
		});
		assert.deepEqual(asked, ['https://www.lug.dev/api/handle?handle=pranay']);
	});

	it('says it could not check when lug.dev fails', async () => {
		stubFetch(async () => {
			throw new Error('network');
		});
		assert.equal((await ask('pranay')).status, 502);
		stubFetch(async () =>
			Response.json({ error: 'unconfigured' }, { status: 503 }),
		);
		assert.equal((await ask('pranay')).status, 502);
	});
});

describe('homepage claim', () => {
	const realFetch = globalThis.fetch;
	afterEach(() => {
		globalThis.fetch = realFetch;
	});
	const claim = (name: string, visit: Record<string, string> = {}) => {
		const form = new FormData();
		form.set('handle', name);
		for (const [key, value] of Object.entries(visit)) form.set(key, value);
		return claimHandle('', form);
	};
	it('starts without a name, and asks nobody about it', async () => {
		const asked = stubFetch(async () => Response.json({}));
		await assert.rejects(claim(''), (err: Error & { digest: string }) =>
			err.digest?.includes('/login?mode=lug&redirect=%2Fme;'),
		);
		assert.deepEqual(asked, []);
	});
	it('takes the name out of a whole address', async () => {
		const asked = stubFetch(async () => Response.json({ available: true }));
		await assert.rejects(claim('acme.lug.dev'));
		assert.deepEqual(asked, ['https://www.lug.dev/api/handle?handle=acme']);
	});
	it('takes the campaign along to the sign-in', async () => {
		stubFetch(async () => Response.json({ available: true }));
		await assert.rejects(
			claim('sample-name', {
				utm_source: 'youtube',
				utm_campaign: 'launch & more',
				utm_content: 'dropped',
			}),
			(err: Error & { digest: string }) =>
				err.digest?.includes(
					'&utm_source=youtube&utm_campaign=launch%20%26%20more',
				) && !err.digest.includes('dropped'),
		);
	});
	it('stops taken, blocked and reserved names before sign-in', async () => {
		for (const reason of ['taken', 'blocked', 'reserved']) {
			stubFetch(async () => Response.json({ available: false, reason }));
			assert.equal(
				await claim('sample-name'),
				reason === 'taken'
					? 'sample-name.lug.dev is taken. Try another name.'
					: 'That name is unavailable. Try another.',
			);
		}
	});
	it('hands off only the handle if available or the check fails', async () => {
		for (const status of [200, 429, 502]) {
			const asked = stubFetch(async () =>
				Response.json({ available: true }, { status }),
			);
			await assert.rejects(
				claim('sample-name'),
				(err: Error & { digest: string }) =>
					err.digest?.includes(
						'handle=sample-name&redirect=%2Fme%3Fhandle%3Dsample-name',
					),
			);
			assert.deepEqual(asked, [
				'https://www.lug.dev/api/handle?handle=sample-name',
			]);
		}
	});
});
