import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { it } from 'node:test';
import { GET_WITH_BODY, getWithBodyProblemsIn } from './get-with-body.ts';

const PACKAGES = path.join(import.meta.dirname, '../packages');

function problemsOf(manifest: object, allowed?: Record<string, string>) {
	const root = fs.mkdtempSync(path.join(os.tmpdir(), 'get-with-body-'));
	try {
		const plugin = path.join(root, 'acme');
		fs.mkdirSync(plugin);
		fs.writeFileSync(
			path.join(plugin, 'acme-manifest.json'),
			JSON.stringify(manifest),
		);
		return getWithBodyProblemsIn(plugin, allowed);
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
}

it('refuses a GET or HEAD that is marked with a body', () => {
	const operations = [
		{ id: 'a.list', method: 'GET', request: 'json' },
		{ id: 'a.check', method: 'HEAD', request: 'form' },
		{ id: 'a.search', method: 'POST', request: 'json' },
		{ id: 'a.remove', method: 'DELETE', request: 'json' },
		{ id: 'a.get', method: 'GET', request: 'none' },
		{ id: 'a.old', method: 'GET' },
	];
	assert.deepEqual(problemsOf({ operations }), [
		'acme-manifest.json: a.list is a GET with "request": "json", and fetch refuses to send a GET that has a body',
		'acme-manifest.json: a.check is a HEAD with "request": "form", and fetch refuses to send a HEAD that has a body',
	]);
	assert.equal(
		problemsOf({ operations }, { 'acme/a.list': 'the vendor reads it' }).length,
		1,
	);
});

it('passes a manifest without a list of operations', () => {
	assert.deepEqual(problemsOf({ definitions: {} }), []);
});

it('holds only exceptions that are still needed', () => {
	const needed = new Set(
		Object.keys(GET_WITH_BODY).map((key) => key.split('/')[0] ?? ''),
	);
	let marked = 0;
	for (const plugin of needed) {
		const folder = path.join(PACKAGES, plugin);
		assert.deepEqual(getWithBodyProblemsIn(folder), []);
		marked += getWithBodyProblemsIn(folder, {}).length;
	}
	assert.equal(marked, Object.keys(GET_WITH_BODY).length);
});
