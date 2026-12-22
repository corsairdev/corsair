import { createCorsair } from 'corsair/core';
import { upstash } from './index';

const email = process.env.UPSTASH_EMAIL;
const key = process.env.UPSTASH_API_KEY;
const enabled = Boolean(email && key);
if (!enabled)
	console.warn(
		'Skipping Upstash live tests. Set UPSTASH_EMAIL and UPSTASH_API_KEY to run them.',
	);

(enabled ? describe : describe.skip)('Upstash Developer API live', () => {
	const api = createCorsair({ plugins: [upstash({ email, key })] }).upstash.api;
	it.each([
		['Redis databases', () => api.redis.list({})],
		['Vector indexes', () => api.vector.list({})],
		['Search indexes', () => api.search.list({})],
		['QStash accounts', () => api.qstash.list({})],
		['teams', () => api.teams.list({})],
		['audit logs', () => api.auditLogs.list({})],
		['QStash egress addresses', () => api.qstash.ipv4({})],
	] as const)('lists %s', async (_name, read) => {
		expect(Array.isArray(await read())).toBe(true);
	});
});
