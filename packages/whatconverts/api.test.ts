import { createCorsair } from 'corsair/core';
import { whatconverts } from './index';

const enabled = process.env.WHATCONVERTS_LIVE_READ === '1';
const key = enabled ? process.env.WHATCONVERTS_API_TOKEN?.trim() : undefined;
const secret = enabled
	? process.env.WHATCONVERTS_API_SECRET?.trim()
	: undefined;
const ready = Boolean(key && secret);
if (!ready)
	process.stderr.write(
		'Skipping WhatConverts live read. Set WHATCONVERTS_LIVE_READ=1 and WHATCONVERTS_API_TOKEN and WHATCONVERTS_API_SECRET to enable.\n',
	);
(ready ? it : it.skip)(
	'checks an authenticated read without printing customer data',
	async () => {
		const result = await createCorsair({
			plugins: [whatconverts({ key, secret })],
		}).whatconverts.api.leads.list({ leads_per_page: 1 });
		expect(Array.isArray(result.leads)).toBe(true);
	},
	45000,
);
