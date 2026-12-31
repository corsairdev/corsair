import assert from 'node:assert/strict';
import { it } from 'node:test';
import {
	changesConnect,
	connectProblems,
	needsKey,
	offeredAuthTypes,
	offersSignIn,
	readConnect,
	readRecommendedAuth,
} from './plugin-connect.ts';

const plugin = {
	auth: [
		{ authType: 'api_key', accountFields: ['api_key', 'site', 'hook_id'] },
		{ authType: 'oauth_2', accountFields: ['access_token'] },
	],
	api: [
		{ shortPath: 'me.get', riskLevel: 'read', input: { fields: [] } },
		{
			shortPath: 'items.get',
			riskLevel: 'read',
			input: { fields: [{ key: 'id' }, { key: 'page', optional: true }] },
		},
		{ shortPath: 'items.create', riskLevel: 'write' },
	],
	signIn: true,
};
const problems = (connect: unknown) => connectProblems(connect, plugin);

it('takes a full block, and none at all', () => {
	const connect = readConnect(`
displayName: Acme
connect:
  fields:
    api_key: { label: API token }
    site: { required: true, example: acme }
    hook_id: { optional: true }
  check:
    op: items.get
    args: { id: "1" }
    refused: { status: 403, says: api key not found }
`);
	assert.deepEqual(problems(connect), []);
	assert.deepEqual(problems(readConnect('displayName: Acme')), []);
	assert.deepEqual(
		problems({ check: { none: 'every read costs credits' } }),
		[],
	);
	assert.deepEqual(problems({ check: { op: 'me.get', paid: true } }), []);
	assert.match(
		problems({ check: { op: 'me.get', paid: 'yes' } })[0]!,
		/paid is true or left out/,
	);
	assert.match(
		problems({ check: { none: 'every read is billed', paid: true } })[0]!,
		/no call to pay for/,
	);
});

it("takes where to get the key, and refuses a link or steps a form can't show", () => {
	const help = {
		url: 'https://acme.com/settings/keys',
		label: 'Create a key in Acme',
		steps: 'Choose Create key and paste it here.',
	};
	assert.deepEqual(problems({ key_help: help }), []);
	const guide = { url: 'https://help.acme.com/keys', label: "Acme's guide" };
	assert.deepEqual(problems({ key_help: { ...help, guide } }), []);
	// `unknown`: the point is to pass values the type wouldn't allow.
	const said = (change: Record<string, unknown>) =>
		problems({ key_help: { ...help, ...change } }).join();
	assert.match(said({ url: 'http://acme.com' }), /url must be an https/);
	assert.match(said({ url: 'javascript:alert(1)' }), /url must be an https/);
	assert.match(said({ url: 'https://me:pw@acme.com' }), /url must be an https/);
	assert.match(said({ label: '' }), /label must be one line/);
	assert.match(said({ steps: undefined }), /steps must be one line/);
	assert.match(said({ steps: 'a'.repeat(481) }), /steps must be one line/);
	assert.match(said({ steps: 'One.\rTwo.' }), /steps must be one line/);
	assert.match(said({ guide: { url: guide.url } }), /guide.label must be/);
	assert.match(said({ href: 'x' }), /href is not a known setting/);
	assert.match(
		said({ guide: { ...guide, steps: 'x' } }),
		/guide.steps is not a known setting/,
	);
	const oauthOnly = {
		auth: [{ authType: 'oauth_2', accountFields: [] }],
		api: [],
		signIn: true,
	};
	assert.match(
		connectProblems({ key_help: help }, oauthOnly).join(),
		/there is none/,
	);
});

it('takes a note to read before a sign-in, for an app that has one', () => {
	const note = 'Acme only connects accounts on its Pro plan.';
	assert.deepEqual(problems({ sign_in_note: note }), []);
	assert.match(problems({ sign_in_note: '' })[0]!, /one line of 300/);
	assert.match(
		problems({ sign_in_note: 'a'.repeat(301) })[0]!,
		/one line of 300/,
	);
	const keyOnly = {
		auth: [{ authType: 'api_key', accountFields: ['api_key'] }],
		api: [],
		signIn: false,
	};
	assert.match(
		connectProblems({ sign_in_note: note }, keyOnly).join(),
		/for a sign-in, and there is none/,
	);
	// The docs pass only the key types, for an app that also signs people in (Wave).
	assert.deepEqual(
		connectProblems({ sign_in_note: note }, { ...keyOnly, signIn: true }),
		[],
	);
	const offers = (types: string) =>
		offersSignIn(`type O = { authType?: PickAuth<${types}> };`, []);
	assert.equal(offers("'api_key' | 'managed'"), true);
	assert.equal(offers("'api_key' | 'oauth_2'"), true);
	assert.equal(offers("'api_key'"), false);
	assert.equal(offersSignIn('no auth types here', ['oauth_2']), true);
});

it('refuses a field or a setting there is none of', () => {
	assert.match(problems({ fields: { sites: {} } })[0]!, /sites is not a field/);
	assert.match(
		problems({ start_with: 'oauth_2' })[0]!,
		/start_with is not a known/,
	);
	assert.match(
		problems({ fields: { site: { required: true, optional: true } } })[0]!,
		/required and optional/,
	);
	assert.deepEqual(
		problems({ fields: { site: { needed_for: 'exports' } } }),
		[],
	);
	assert.match(
		problems({
			fields: { site: { required: true, needed_for: 'exports' } },
		})[0]!,
		/required and needed_for/,
	);
	assert.match(
		problems({ fields: { site: { requried: true } } })[0]!,
		/requried/,
	);
});

it('takes without_key only beside what the key is for', () => {
	// `unknown`: some of these values are wrong on purpose, which the setting's own type wouldn't let through.
	const said = (without_key: unknown, api_key: object = {}) =>
		problems({ fields: { api_key }, without_key });
	assert.deepEqual(said('ready', { needed_for: 'editing' }), []);
	assert.deepEqual(said('choice', { needed_for: 'editing' }), []);
	// Hacker News: no call reads a key.
	assert.deepEqual(said('ready', { optional: true }), []);
	assert.match(said('yes', { needed_for: 'editing' })[0]!, /ready or choice/);
	assert.match(said('ready')[0]!, /what the key is needed_for/);
	assert.match(said('ready', { required: true })[0]!, /needed_for/);
});

it('takes needs_key only for operations there are, beside without_key', () => {
	const fields = { api_key: { needed_for: 'editing' } };
	const said = (needs_key: string[], without_key?: string) =>
		problems({ fields, needs_key, ...(without_key ? { without_key } : {}) });
	assert.deepEqual(said(['items.*', 'me.get'], 'ready'), []);
	assert.match(
		said(['items.nope'], 'ready')[0]!,
		/no operation is called items.nope/,
	);
	assert.match(said([], 'ready')[0]!, /must list operations/);
	assert.match(said(['me.get'])[0]!, /goes beside without_key/);
});

it('takes sign_in_runs only where a sign-in and a key each run something', () => {
	// `unknown`: some of these lists are wrong on purpose, which the setting's own type wouldn't let through.
	const said = (sign_in_runs: unknown, more = {}) =>
		problems({ sign_in_runs, ...more });
	assert.deepEqual(said(['items.*']), []);
	assert.deepEqual(said(['items.*'], { check: { op: 'me.get' } }), []);
	assert.match(said(['items.nope'])[0]!, /no operation is called items.nope/);
	assert.match(said([])[0]!, /must list operations/);
	assert.match(said('items.*')[0]!, /must list operations/);
	assert.match(said(['items.*', 'me.get'])[0]!, /nothing for a key to run/);
	// A key account can't run it, so every good key would fail the check.
	assert.match(
		said(['me.get'], { check: { op: 'me.get' } })[0]!,
		/can't try a key/,
	);
	// A group in one list and an operation of it in the other still clash.
	const withKey = (needs_key: string[]) =>
		said(['items.*'], {
			without_key: 'choice',
			fields: { api_key: { needed_for: 'items' } },
			needs_key,
		});
	assert.match(withKey(['items.get'])[0]!, /both list items.get$/);
	assert.deepEqual(withKey(['me.get']), []);
	const keyOnly = { ...plugin, signIn: false };
	assert.match(
		connectProblems({ sign_in_runs: ['items.*'] }, keyOnly)[0]!,
		/both a sign-in and a key/,
	);
});

it('knows which operations need the key', () => {
	const connect = {
		without_key: 'ready',
		needs_key: ['me.get', 'edit.*'],
	} as const;
	const needs = (op: string) =>
		needsKey({ ...connect, needs_key: [...connect.needs_key] }, op);
	assert.deepEqual(
		['me.get', 'edit.undo', 'editing.undo', 'pages.get'].map(needs),
		[true, true, false, false],
	);
	assert.equal(needsKey({ without_key: 'ready' }, 'pages.get'), false);
	assert.equal(needsKey(undefined, 'pages.get'), true);
});

it('refuses a check that would change something, or that can not run', () => {
	assert.match(problems({ check: { op: 'items.create' } })[0]!, /not a read/);
	assert.match(problems({ check: { op: 'items.get' } })[0]!, /also needs id/);
	assert.match(problems({ check: { op: 'nope' } })[0]!, /doesn't exist/);
	assert.match(problems({ check: { none: '' } })[0]!, /must say why/);
	assert.match(
		problems({ check: { none: 'TODO say why' } })[0]!,
		/must say why/,
	);
	// Words this short match answers that have nothing to do with the key.
	assert.match(
		problems({
			check: { op: 'me.get', refused: { status: 403, says: 'no' } },
		})[0]!,
		/6 characters/,
	);
});

it('reads the auth types from the code, not from an example in a comment', () => {
	const source = `
/**
 *   Example: PickAuth<'api_key' | 'oauth_2'> for plugins that support both.
 */
// PickAuth<'oauth_2'>
export type Options = { authType?: PickAuth<'bot_token'>; };`;
	assert.deepEqual(offeredAuthTypes(source), [['bot_token']]);
});

it('takes the hosts a value is the first part of, whole domains only', () => {
	const site = (host_of: unknown) =>
		problems({ fields: { site: { required: true, host_of } } });
	assert.deepEqual(site(['.acme.com', '.eu.acme.com']), []);
	for (const wrong of [['.com'], ['acme.com'], [], '.acme.com'])
		assert.match(site(wrong)[0]!, /host_of/);
});

it('keeps to one way to say a thing', () => {
	assert.match(
		problems({ check: { none: 'every read is billed', op: 'me.get' } })[0]!,
		/both none and op/,
	);
	assert.deepEqual(problems({ instead_of_key: ['site'] }), []);
	assert.match(problems({ instead_of_key: ['secret'] })[0]!, /instead_of_key/);
	assert.match(problems({ instead_of_key: ['api_key'] })[0]!, /instead_of_key/);
});

it('reads auth types past comment marks inside strings', () => {
	const source = `
const hosts = 'https://*.acme.com/*';
/** @example PickAuth<'oauth_2'> */
type Options = { authType?: PickAuth<'api_key' | 'bot_token'> }; // PickAuth<'managed'>
`;
	assert.deepEqual(offeredAuthTypes(source), [['api_key', 'bot_token']]);
});

it('refuses a recommended sign-in the plugin does not offer, or the catalog can not carry', () => {
	const source = (types: string) => `authType?: PickAuth<${types}>;`;
	const read = (recommended: string | undefined, from: string) =>
		readRecommendedAuth(recommended, from, ['api_key']);
	assert.deepEqual(read('managed', source("'api_key' | 'managed'")), {
		auth: 'managed',
	});
	assert.deepEqual(read(undefined, source("'api_key'")), {});
	assert.match(read('managed', source("'api_key'")).problem!, /api_key/);
	assert.ok(
		read('managed_pricing', source("'api_key' | 'managed_pricing'")).problem,
	);
	// Clerk's source names no types, so its one sign-in counts.
	assert.deepEqual(read('api_key', ''), { auth: 'api_key' });
	assert.ok(read('managed', '').problem);
});

it('tells a change to the form from a change to the docs', () => {
	const yaml = 'displayName: Acme\nconnect:\n  check: { op: me.get }\n';
	assert.equal(changesConnect(yaml, yaml.replace('Acme', 'Acme Inc')), false);
	assert.equal(changesConnect(yaml, yaml.replace('me.get', 'you.get')), true);
	assert.equal(changesConnect(yaml, `${yaml}recommendedAuth: oauth_2\n`), true);
	assert.equal(changesConnect(yaml, ': not yaml: ['), true);
	assert.equal(
		changesConnect('displayName: Acme\n', 'displayName: Acme\nconnect:\n'),
		true,
	);
});

it('reads real authentication declarations between template literals and block comments', () => {
	const source = [
		'const route = `https://${host}/api/*`;',
		"type Options = { authType?: PickAuth<'bot_token'> };",
		"/** Legacy example: PickAuth<'api_key' | 'oauth_2'> */",
		"const example = `PickAuth<'oauth_2' | 'managed'>`;",
	].join('\n');
	assert.deepEqual(offeredAuthTypes(source), [['bot_token']]);
});

it('preserves qualified and renamed PickAuth methods when the factory defaults to OAuth', () => {
	for (const source of [
		"type Login = SDK.PickAuth<'api_key' | 'oauth_2'>;",
		"type Login = SDK.Core.PickAuth<'api_key' | 'oauth_2'>;",
		"import type { PickAuth as Login } from 'corsair/core'; type T = Login<'api_key' | 'oauth_2'>;",
		"import { type PickAuth as Auth } from 'corsair/core'; type T = Auth<'api_key' | 'oauth_2'>;",
	]) {
		assert.deepEqual(
			offeredAuthTypes(source),
			[['api_key', 'oauth_2']],
			source,
		);
		assert.deepEqual(readRecommendedAuth('api_key', source, ['oauth_2']), {
			auth: 'api_key',
		});
	}
});

it('ignores sample imports and unrelated qualified type names', () => {
	const source = [
		'const help = "import { PickAuth as Login } from \'corsair/core\'";',
		"type Other = Login<'oauth_2'> | SDK.Other<'api_key'>;",
		"/* type Methods = SDK.PickAuth<'api_key'>; */",
		"const example = `SDK.PickAuth<'oauth_2'>`;",
		"import { PickAuth as Local } from 'corsair/core';",
		"type Separate = Another.Local<'bot_token'>;",
	].join('\n');
	assert.deepEqual(offeredAuthTypes(source), []);
});
