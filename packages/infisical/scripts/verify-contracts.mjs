import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getStructuredSchema } from 'corsair';
import { createCorsair } from 'corsair/core';
import { infisical } from '../dist/index.js';

const sdk = createCorsair({
	plugins: [infisical({ key: 'fixture', permissions: { mode: 'open' } })],
});
const api = sdk.infisical.api;
const fixtures = JSON.parse(readFileSync(0, 'utf8'));
for (const [group, selector] of [
	['rotations', 'rotationType'],
	['syncs', 'destination'],
]) {
	const choices = fixtures
		.filter((f) => f.name === group + '.create')
		.map((f) => f.input[selector]);
	for (const method of ['create', 'update']) {
		const form = getStructuredSchema(
			sdk,
			'infisical.api.' + group + '.' + method,
		);
		assert.deepEqual(
			new Set(form?.input?.fields?.[selector]?.enum),
			new Set(choices),
			group + '.' + method + ' provider discovery',
		);
	}
}
let passes = 0;
const failures = new Map();
for (const f of fixtures) {
	let called = false;
	globalThis.fetch = async (url, req) => {
		called = true;
		const u = new URL(url);
		assert.equal(u.pathname, f.path);
		assert.equal(req.method, f.method);
		assert.deepEqual(
			Object.fromEntries(u.searchParams),
			Object.fromEntries(
				Object.entries(f.query).map(([k, v]) => [k, String(v)]),
			),
		);
		assert.deepEqual(req.body ? JSON.parse(req.body) : null, f.body);
		return f.name === 'rotations.checkCredentials'
			? new Response(null, { status: 200 })
			: Response.json(f.output);
	};
	const [group, action] = f.name.split('.');
	try {
		const output = await api[group][action](f.input);
		assert.ok(called);
		if (f.name !== 'rotations.checkCredentials')
			assert.deepEqual(output, f.output);
		passes++;
	} catch (e) {
		const k =
			f.name +
			' ' +
			(e.issues?.map((i) => i.code + ':' + i.path.join('.')).join(',') ??
				e.message.slice(0, 120));
		failures.set(k, [
			1 + (failures.get(k)?.[0] ?? 0),
			f.input.destination ?? f.input.rotationType ?? '',
		]);
	}
}
if (!fixtures.length) throw new Error('No Infisical routes found');
console.log(
	`Verified ${passes} of ${fixtures.length} Infisical REST contracts`,
);
if (failures.size) {
	console.error([...failures.entries()]);
	process.exitCode = 1;
}
