import assert from 'node:assert/strict';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { it } from 'node:test';
import type { PluginWebhookContract } from '../packages/corsair/core/index.ts';
import {
	contractProblems,
	expectsAcceptance,
	expectsEventName,
	owesContract,
} from './webhook-contract.ts';

const contract: PluginWebhookContract = {
	verify({ headers, rawBody }, secret) {
		const given = Buffer.from(headers['x-signature'] ?? '');
		const expected = Buffer.from(
			createHmac('sha256', secret).update(rawBody).digest('hex'),
		);
		return (
			secret !== '' &&
			given.length === expected.length &&
			timingSafeEqual(given, expected)
		);
	},
	eventName: ({ rawBody }) => (rawBody.startsWith('{') ? 'item.added' : null),
};
const problems = (over: Partial<PluginWebhookContract>) =>
	contractProblems({ ...contract, ...over });

it('takes a contract that refuses what no vendor sent', async () => {
	assert.deepEqual(await contractProblems(contract), []);
});

it('finds a check nobody finished', async () => {
	const found = await problems({ verify: () => true });
	assert.ok(found.some((p) => /accepts no signature$/.test(p)));
	assert.ok(found.some((p) => /accepts a made-up signature/.test(p)));
});

it('finds one that lets an empty secret match an empty signature', async () => {
	const found = await problems({
		verify: ({ headers }, secret) =>
			(headers['x-hook-secret'] ?? '') === secret,
	});
	assert.deepEqual(
		found.map((p) => p.replace('webhookContract.verify accepts ', '')),
		[
			'no signature while no secret is saved',
			'an empty signature while no secret is saved',
		],
	);
});

it('finds one that signs with an empty secret', async () => {
	const found = await problems({
		verify: ({ headers, rawBody }, secret) =>
			headers['x-signature'] ===
			createHmac('sha256', secret).update(rawBody).digest('hex'),
	});
	assert.equal(found.length, 1);
	assert.match(found[0]!, /accepts a signature made with an empty secret/);
});

it('finds one that throws, or names an event with something else', async () => {
	const throws = await problems({
		eventName: ({ rawBody }) => JSON.parse(rawBody).type,
	});
	assert.ok(throws.some((p) => /eventName throws on no body/.test(p)));
	const odd = await problems({
		// `undefined` is what a lookup without `?? null` answers, and the type alone doesn't stop it in a cast.
		eventName: () => undefined as unknown as null,
	});
	assert.match(odd[0]!, /answers undefined/);
});

it('asks for a contract with new webhooks, and leaves older plugins alone', () => {
	assert.equal(owesContract(null), true);
	assert.equal(owesContract({ hadWebhooks: false, hadContract: false }), true);
	assert.equal(owesContract({ hadWebhooks: true, hadContract: true }), true);
	assert.equal(owesContract({ hadWebhooks: true, hadContract: false }), false);
});

it('wants a test that expects a delivery to be accepted', () => {
	const test = (expectation: string) =>
		`const { verify } = acme().webhookContract;\n${expectation}`;
	for (const accepts of [
		'expect(verify(signed, secret)).toBe(true);',
		'await expect(verify(signed, secret)).resolves.toBe(true);',
		'assert.equal(verify(signed, secret), true);',
		'assert.ok(await verify(signed, secret));',
		"const ok = verify(signed, secret);\nit('a', () => { expect(ok).toBe(true); });",
		'const ok = await verify(signed, secret);\nexpect(ok).toBe(true);',
		'const check = (d) => verify(d, secret);\nexpect(check(signed)).toBe(true);',
		'function check(d) { return verify(d, secret); }\nexpect(check(signed)).toBeTruthy();',
		'let ok;\nok = await verify(signed, secret);\nexpect(ok).toBe(true);',
	])
		assert.equal(expectsAcceptance(test(accepts)), true, accepts);
	for (const not of [
		'expect(verify(forged, secret)).toBe(false);',
		'expect(verify).toBeDefined();',
		'expect(verify(forged, secret)).not.toBe(true);',
		'expect(!verify(forged, secret)).toBe(true);',
		'assert.ok(verify(forged, secret) === false);',
		'expect(verify(forged, secret)).toBe(false);\nexpect(list()).toBe(true);',
		'const refuses = (d) => !verify(d, secret);\nexpect(refuses(forged)).toBe(true);',
		'// expect(verify(signed, secret)).toBe(true);',
		'let ok = true;\nexpect(ok).toBe(true);\nok = verify(forged, secret);',
		'function check(d) { let ok = true; return ok; ok = verify(d, secret); }\nexpect(check(signed)).toBe(true);',
		// The same name in two tests, and ones that hide the outer one.
		'const ok = verify(forged, secret);\ntry { throw true; } catch (ok) { expect(ok).toBe(true); }',
		'const ok = verify(forged, secret);\nfor (const ok of [true]) expect(ok).toBe(true);',
		'function check(d) { return true; return verify(d, secret); }\nexpect(check(signed)).toBe(true);',
		"it('a', () => { const ok = verify(forged, secret); expect(ok).toBe(false); });\nit('b', () => { const ok = true; expect(ok).toBe(true); });",
		"const ok = verify(forged, secret);\nit.each([true])('b', (ok) => { expect(ok).toBe(true); });",
	])
		assert.equal(expectsAcceptance(test(not)), false, not);
	assert.equal(expectsAcceptance('expect(list()).toBe(true);'), false);
});

it('wants a test that expects an event to have a name', () => {
	const test = (expectation: string) =>
		`const contract = acme().webhookContract;\n${expectation}`;
	for (const names of [
		"expect(contract.eventName(signed)).toBe('items.added');",
		"assert.equal(contract.eventName(signed), 'items.added');",
		"assert.equal('items.added', contract.eventName(signed));",
		"expect(contract.eventName(signed)).toBe('items.' + action);",
		"const name = 'items.added';\nexpect(contract.eventName(signed)).toBe(name);",
		"let name = null;\nname = 'items.added';\nexpect(contract.eventName(signed)).toBe(name);",
		"it.each(['items.added'])('%s', (name) => { expect(contract.eventName(signed)).toBe(name); });",
	])
		assert.equal(expectsEventName(test(names)), true, names);
	for (const not of [
		'expect(contract.eventName(unknown)).toBe(null);',
		'expect(contract.eventName(unknown)).toBe(null,);',
		'expect(contract.eventName(unknown)).toBe(null as never);',
		'expect(contract.eventName(unknown)).toBe(undefined);',
		'const none = null;\nexpect(contract.eventName(unknown)).toBe(none);',
		'let none = null;\nnone = undefined;\nexpect(contract.eventName(unknown)).toBe(none);',
		"let none = null;\nexpect(contract.eventName(unknown)).toBe(none);\nnone = 'items.added';",
		"expect(contract.eventName(unknown)).not.toBe('items.added');",
		"expect(contract.eventName(unknown)).toBe(null);\nexpect(name()).toBe('x');",
		'expect(contract.eventName).toBeDefined();',
	])
		assert.equal(expectsEventName(test(not)), false, not);
});
