import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getStructuredSchema } from 'corsair';
import { createCorsair } from 'corsair/core';
import { infisical } from '../dist/index.js';
import { assertFixtureCoverage } from './fixture-coverage.cjs';

const plugin = infisical({ key: 'fixture', permissions: { mode: 'open' } });
const sdk = createCorsair({ plugins: [plugin] });
const api = sdk.infisical.api;
const fixtures = JSON.parse(readFileSync(0, 'utf8'));
assertFixtureCoverage(
	plugin.endpoints,
	fixtures,
	(name) => getStructuredSchema(sdk, 'infisical.api.' + name)?.input?.fields,
);
let passes = 0;
const routes = new Set();
const failedRoutes = new Set();
const failures = new Map();
for (const f of fixtures) {
	const route = f.method + ' ' + f.path;
	routes.add(route);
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
		return Object.hasOwn(f, 'output')
			? Response.json(f.output, { status: f.status })
			: new Response(null, { status: f.status });
	};
	const [group, action] = f.name.split('.');
	try {
		const output = await api[group][action](f.input);
		assert.ok(called);
		assert.deepEqual(output, f.output);
		passes++;
	} catch (e) {
		failedRoutes.add(route);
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
console.log(
	`Verified ${routes.size - failedRoutes.size} of ${routes.size} Infisical REST routes (${passes}/${fixtures.length} request cases)`,
);
if (failures.size) {
	console.error([...failures.entries()]);
	process.exitCode = 1;
}
