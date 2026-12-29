import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { CLAIM_HREF } from './site-links';
import { startUrl } from './start-url';

/** The sign-in link's own query, and the query of the page it returns to. */
function read(search: string) {
	const url = new URL(startUrl(search));
	assert.equal(url.origin + url.pathname, 'https://hub.corsair.dev/login');
	assert.equal(url.searchParams.get('mode'), 'lug');
	const back = new URL(url.searchParams.get('redirect') ?? '', url.origin);
	assert.equal(back.pathname, '/me');
	return {
		login: Object.fromEntries(url.searchParams),
		me: Object.fromEntries(back.searchParams),
	};
}

describe('startUrl', () => {
	it('is where Get started goes when the link carries nothing', () => {
		assert.equal(startUrl(''), CLAIM_HREF);
		assert.equal(startUrl('?step=pick'), CLAIM_HREF);
	});

	it('takes the visitor along, and nothing that is not an id', () => {
		const id = '0198f1c2-7a3b-7c4d-8e5f-001122334455';
		assert.equal(read('?ph_did=' + id).login.ph_did, id);
		assert.equal(startUrl('?ph_did=me@example.com'), CLAIM_HREF);
	});

	it('opens one app’s own setup', () => {
		const { login, me } = read('?apps=fal');
		assert.deepEqual(me, { add: 'fal' });
		assert.equal(login.plugins, 'fal');
		assert.equal(startUrl('?plugins=fal'), startUrl('?apps=fal'));
	});

	it('keeps several apps, without repeats or ids that can’t be apps', () => {
		const { login, me } = read('?apps=Gmail,%20slack,no/pe,gmail');
		assert.deepEqual(me, { plugins: 'gmail,slack' });
		assert.equal(login.plugins, 'gmail,slack');
		assert.equal(
			read('?apps=a,b,c,d,e,f,g,h,i,j').me.plugins,
			'a,b,c,d,e,f,g,h',
		);
	});

	it('keeps a skill, which brings its own apps', () => {
		assert.deepEqual(read('?apps=gmail,slack&skill=morning-brief').me, {
			skill: 'morning-brief',
		});
		assert.deepEqual(read('?skill=../x').me, {});
	});

	it('keeps a name that could be claimed', () => {
		const { login, me } = read('?handle=Maya&apps=gmail');
		assert.deepEqual(me, { handle: 'maya', add: 'gmail' });
		assert.equal(login.handle, 'maya');
		assert.deepEqual(read('?handle=Acme%20Co').me, {});
		assert.deepEqual(read('?handle=admin').me, {});
	});

	it('keeps the campaign, so a blog post still gets the credit', () => {
		const { login } = read(
			'?utm_source=blog&utm_medium=post&utm_campaign=claude-duet&x=1',
		);
		assert.equal(login.utm_source, 'blog');
		assert.equal(login.utm_medium, 'post');
		assert.equal(login.utm_campaign, 'claude-duet');
		assert.equal('x' in login, false);
	});
});
