import { createCorsair } from 'corsair/core';
import { visualpingEndpointMeta } from './endpoints';
import { visualping } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [visualping({ key, permissions: { mode: 'open' } })],
}).visualping.api;

it('account.get sends GET and enforces the read risk level', async () => {
	const fixture = { userId: 1, workspaces: [{ id: 2, name: 'Example' }] };
	const args: Parameters<typeof api.account.get>[0] = {};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.account.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://account.api.visualping.io/describe-user',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(visualpingEndpointMeta['account.get'].riskLevel).toBe('read');
});
it('account.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.get({})).rejects.toThrow(/response/);
});

it('jobs.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		jobs: [{ id: 3, active: true, description: 'Pricing' }],
		totalPages: 1,
	};
	const args: Parameters<typeof api.jobs.list>[0] = {
		workspaceId: 2,
		pageIndex: 0,
		pageSize: 20,
		sortBy: ['id_asc'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.jobs.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://job.api.visualping.io/v2/jobs?workspaceId=2&pageIndex=0&pageSize=20&sortBy=id_asc',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(visualpingEndpointMeta['jobs.list'].riskLevel).toBe('read');
});
it('jobs.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.jobs.list({
			workspaceId: 2,
			pageIndex: 0,
			pageSize: 20,
			sortBy: ['id_asc'],
		}),
	).rejects.toThrow(/response/);
});

it('jobs.get sends GET and enforces the read risk level', async () => {
	const fixture = {
		id: 3,
		active: true,
		description: 'Pricing',
		changes: [
			{ created: '2026-11-10T00:00:00Z', englishSummary: 'Price changed' },
		],
	};
	const args: Parameters<typeof api.jobs.get>[0] = { jobId: 3, workspaceId: 2 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.jobs.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://job.api.visualping.io/v2/jobs/3?workspaceId=2',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(visualpingEndpointMeta['jobs.get'].riskLevel).toBe('read');
});
it('jobs.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.jobs.get({ jobId: 3, workspaceId: 2 })).rejects.toThrow(
		/response/,
	);
});

it('jobs.create sends POST and enforces the destructive risk level', async () => {
	const fixture = { jobid: '3' };
	const args: Parameters<typeof api.jobs.create>[0] = {
		body: {
			workspaceId: 2,
			url: 'https://example.org/pricing',
			description: 'Pricing',
			interval: '1440',
			notification: {
				config: {
					webhook: {
						url: 'https://example.org/alerts',
						active: true,
						notificationType: 'webhook',
					},
				},
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.jobs.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://job.api.visualping.io/v2/jobs');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(visualpingEndpointMeta['jobs.create'].riskLevel).toBe('destructive');
});
it('jobs.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.jobs.create({
			body: {
				workspaceId: 2,
				url: 'https://example.org/pricing',
				description: 'Pricing',
				interval: '1440',
				notification: {
					config: {
						webhook: {
							url: 'https://example.org/alerts',
							active: true,
							notificationType: 'webhook',
						},
					},
				},
			},
		}),
	).rejects.toThrow(/response/);
});

it('jobs.createFromPreset sends POST and enforces the destructive risk level', async () => {
	const fixture = { jobid: '3' };
	const args: Parameters<typeof api.jobs.createFromPreset>[0] = {
		body: {
			workspaceId: 2,
			url: 'https://example.org/pricing',
			description: 'Pricing',
			savedJobSettingsId: 4,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.jobs.createFromPreset(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://job.api.visualping.io/v2/jobs/from-saved-settings',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(visualpingEndpointMeta['jobs.createFromPreset'].riskLevel).toBe(
		'destructive',
	);
});
it('jobs.createFromPreset rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.jobs.createFromPreset({
			body: {
				workspaceId: 2,
				url: 'https://example.org/pricing',
				description: 'Pricing',
				savedJobSettingsId: 4,
			},
		}),
	).rejects.toThrow(/response/);
});

it('jobs.bulkCreate sends PUT and enforces the destructive risk level', async () => {
	const fixture = { status: 200 };
	const args: Parameters<typeof api.jobs.bulkCreate>[0] = {
		body: {
			workspaceId: 2,
			settings: { interval: '1440' },
			jobs: [{ url: 'https://example.org/pricing' }],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await api.jobs.bulkCreate(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://job.api.visualping.io/v2/jobs/bulk');
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(visualpingEndpointMeta['jobs.bulkCreate'].riskLevel).toBe(
		'destructive',
	);
});
it('jobs.bulkCreate rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.jobs.bulkCreate({
			body: {
				workspaceId: 2,
				settings: { interval: '1440' },
				jobs: [{ url: 'https://example.org/pricing' }],
			},
		}),
	).rejects.toThrow(/response/);
});

it('jobs.bulkCreateFromPreset sends POST and enforces the destructive risk level', async () => {
	const fixture = { jobIds: [3] };
	const args: Parameters<typeof api.jobs.bulkCreateFromPreset>[0] = {
		body: {
			workspaceId: 2,
			savedJobSettingsId: 4,
			jobs: [{ url: 'https://example.org/pricing' }],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.jobs.bulkCreateFromPreset(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://job.api.visualping.io/v2/jobs/bulk-from-saved-settings',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(visualpingEndpointMeta['jobs.bulkCreateFromPreset'].riskLevel).toBe(
		'destructive',
	);
});
it('jobs.bulkCreateFromPreset rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.jobs.bulkCreateFromPreset({
			body: {
				workspaceId: 2,
				savedJobSettingsId: 4,
				jobs: [{ url: 'https://example.org/pricing' }],
			},
		}),
	).rejects.toThrow(/response/);
});

it('jobs.update sends PUT and enforces the destructive risk level', async () => {
	const fixture = { status: 200 };
	const args: Parameters<typeof api.jobs.update>[0] = {
		jobId: 3,
		body: { workspaceId: 2, active: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await api.jobs.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://job.api.visualping.io/v2/jobs/3');
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(visualpingEndpointMeta['jobs.update'].riskLevel).toBe('destructive');
});
it('jobs.update rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.jobs.update({ jobId: 3, body: { workspaceId: 2, active: false } }),
	).rejects.toThrow(/response/);
});

it('jobs.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 200 };
	const args: Parameters<typeof api.jobs.delete>[0] = {
		jobId: 3,
		workspaceId: 2,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await api.jobs.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://job.api.visualping.io/v2/jobs/3?workspaceId=2',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(visualpingEndpointMeta['jobs.delete'].riskLevel).toBe('destructive');
});
it('jobs.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(api.jobs.delete({ jobId: 3, workspaceId: 2 })).rejects.toThrow(
		/response/,
	);
});

it('jobs.launch sends POST and enforces the destructive risk level', async () => {
	const fixture = { neededCredits: 1, userCredits: 15, enoughCredits: true };
	const args: Parameters<typeof api.jobs.launch>[0] = {
		body: { workspaceId: 2, jobIds: [3], dryRun: true },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.jobs.launch(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://job.api.visualping.io/v2/jobs/launch');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(visualpingEndpointMeta['jobs.launch'].riskLevel).toBe('destructive');
});
it('jobs.launch rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.jobs.launch({ body: { workspaceId: 2, jobIds: [3], dryRun: true } }),
	).rejects.toThrow(/response/);
});

it('reports.activity sends POST and enforces the read risk level', async () => {
	const fixture = {
		count: 1,
		items: [{ jobId: 3, changeDetectionLevel: 'regular' }],
	};
	const args: Parameters<typeof api.reports.activity>[0] = {
		body: { workspaceId: 2, scope: { comboId: -2 }, level: 'allChecks' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.reports.activity(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://job.api.visualping.io/v2/jobs/report-page',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(visualpingEndpointMeta['reports.activity'].riskLevel).toBe('read');
});
it('reports.activity rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.reports.activity({
			body: { workspaceId: 2, scope: { comboId: -2 }, level: 'allChecks' },
		}),
	).rejects.toThrow(/response/);
});

it('labels.list sends GET and enforces the read risk level', async () => {
	const fixture = { labels: [{ id: 5, name: 'Pricing' }] };
	const args: Parameters<typeof api.labels.list>[0] = {
		organisationId: 1,
		computeUsage: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.labels.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://job.api.visualping.io/v2/jobs/labels?organisationId=1&computeUsage=1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(visualpingEndpointMeta['labels.list'].riskLevel).toBe('read');
});
it('labels.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.labels.list({ organisationId: 1, computeUsage: 1 }),
	).rejects.toThrow(/response/);
});

it('labels.create sends POST and enforces the write risk level', async () => {
	const fixture = { status: 200 };
	const args: Parameters<typeof api.labels.create>[0] = {
		body: {
			organisationId: 1,
			labels: [{ id: -1, name: 'Pricing', color: '#FFFAEB' }],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await api.labels.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://job.api.visualping.io/v2/jobs/labels');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(visualpingEndpointMeta['labels.create'].riskLevel).toBe('write');
});
it('labels.create rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.labels.create({
			body: {
				organisationId: 1,
				labels: [{ id: -1, name: 'Pricing', color: '#FFFAEB' }],
			},
		}),
	).rejects.toThrow(/response/);
});

it('labels.update sends PUT and enforces the write risk level', async () => {
	const fixture = { status: 200 };
	const args: Parameters<typeof api.labels.update>[0] = {
		body: {
			organisationId: 1,
			labels: [{ id: 5, name: 'Pricing', color: '#FFFAEB' }],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await api.labels.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://job.api.visualping.io/v2/jobs/labels');
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(visualpingEndpointMeta['labels.update'].riskLevel).toBe('write');
});
it('labels.update rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.labels.update({
			body: {
				organisationId: 1,
				labels: [{ id: 5, name: 'Pricing', color: '#FFFAEB' }],
			},
		}),
	).rejects.toThrow(/response/);
});

it('labels.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 200 };
	const args: Parameters<typeof api.labels.delete>[0] = {
		body: { organisationId: 1, id: 5 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await api.labels.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://job.api.visualping.io/v2/jobs/labels');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(visualpingEndpointMeta['labels.delete'].riskLevel).toBe('destructive');
});
it('labels.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.labels.delete({ body: { organisationId: 1, id: 5 } }),
	).rejects.toThrow(/response/);
});

it('labels.assign sends PUT and enforces the write risk level', async () => {
	const fixture = { status: 200 };
	const args: Parameters<typeof api.labels.assign>[0] = {
		body: { organisationId: 1, jobIds: [3], addLabelIds: [5] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await api.labels.assign(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://job.api.visualping.io/v2/jobs/joblabels',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(visualpingEndpointMeta['labels.assign'].riskLevel).toBe('write');
});
it('labels.assign rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.labels.assign({
			body: { organisationId: 1, jobIds: [3], addLabelIds: [5] },
		}),
	).rejects.toThrow(/response/);
});

it('presets.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		items: [{ id: 4, name: 'Weekly', settings: { interval: '10080' } }],
	};
	const args: Parameters<typeof api.presets.list>[0] = { organisationId: 1 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.presets.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://job.api.visualping.io/v2/jobs/saved-job-settings?organisationId=1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
	expect(visualpingEndpointMeta['presets.list'].riskLevel).toBe('read');
});
it('presets.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.presets.list({ organisationId: 1 })).rejects.toThrow(
		/response/,
	);
});

it('presets.create sends POST and enforces the write risk level', async () => {
	const fixture = { savedJobSettingsId: 4 };
	const args: Parameters<typeof api.presets.create>[0] = {
		body: {
			organisationId: 1,
			settings: { name: 'Weekly', settings: { interval: '10080' } },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.presets.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://job.api.visualping.io/v2/jobs/saved-job-settings',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(visualpingEndpointMeta['presets.create'].riskLevel).toBe('write');
});
it('presets.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.presets.create({
			body: {
				organisationId: 1,
				settings: { name: 'Weekly', settings: { interval: '10080' } },
			},
		}),
	).rejects.toThrow(/response/);
});

it('presets.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { status: 200 };
	const args: Parameters<typeof api.presets.delete>[0] = {
		savedJobSettingsId: 4,
		body: { organisationId: 1, savedJobSettingsId: 4 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await api.presets.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://job.api.visualping.io/v2/jobs/saved-job-settings/4',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(visualpingEndpointMeta['presets.delete'].riskLevel).toBe(
		'destructive',
	);
});
it('presets.delete rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.presets.delete({
			savedJobSettingsId: 4,
			body: { organisationId: 1, savedJobSettingsId: 4 },
		}),
	).rejects.toThrow(/response/);
});

it('presets.toggleDefault sends PUT and enforces the write risk level', async () => {
	const fixture = { status: 200 };
	const args: Parameters<typeof api.presets.toggleDefault>[0] = {
		savedJobSettingsId: 4,
		body: { organisationId: 1, savedJobSettingsId: 4, workspaceId: 2 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await api.presets.toggleDefault(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://job.api.visualping.io/v2/jobs/saved-job-settings/4/default',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(visualpingEndpointMeta['presets.toggleDefault'].riskLevel).toBe(
		'write',
	);
});
it('presets.toggleDefault rejects an unexpected acknowledgement', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(
		api.presets.toggleDefault({
			savedJobSettingsId: 4,
			body: { organisationId: 1, savedJobSettingsId: 4, workspaceId: 2 },
		}),
	).rejects.toThrow(/response/);
});

it('blocks mutations in readonly mode before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [visualping({ key, permissions: { mode: 'readonly' } })],
	}).visualping.api;
	await expect(
		readonly.labels.create({
			body: {
				organisationId: 1,
				labels: [{ id: -1, name: 'Pricing', color: '#FFFAEB' }],
			},
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected fields without sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.labels.create>[0] = {
		body: {
			organisationId: 1,
			labels: [{ id: -1, name: 'Pricing', color: '#FFFAEB' }],
		},
	};
	const bad = { ...valid, unexpected: true };
	await expect(api.labels.create(bad)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('does not replay an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.labels.create({
			body: {
				organisationId: 1,
				labels: [{ id: -1, name: 'Pricing', color: '#FFFAEB' }],
			},
		}),
	).rejects.toMatchObject({ status: 503 });
	await expect(
		api.labels.create({
			body: {
				organisationId: 1,
				labels: [{ id: -1, name: 'Pricing', color: '#FFFAEB' }],
			},
		}),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});
it('retries temporary throttling using Retry-After', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(
			Response.json({ userId: 1, workspaces: [{ id: 2, name: 'Example' }] }),
		);
	await expect(api.account.get({})).resolves.toEqual({
		userId: 1,
		workspaces: [{ id: 2, name: 'Example' }],
	});
	expect(wire).toHaveBeenCalledTimes(2);
});

it('keeps the monitor ID and discards confirmation tokens', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 'private', jobid: '23' }));
	expect(
		await api.jobs.create({ body: { url: 'https://example.org' } }),
	).toEqual({ jobid: '23' });
});
it('requires an explicit all-jobs choice and removes that local flag on the wire', async () => {
	const w = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ neededCredits: 2, userCredits: 5, enoughCredits: true }),
		);
	await api.jobs.launch({
		body: { workspaceId: 1, allJobs: true, dryRun: true },
	});
	expect(JSON.parse(String(w.mock.calls[0]?.[1]?.body))).toEqual({
		workspaceId: 1,
		dryRun: true,
	});
});
it('rejects mismatched preset IDs and overlapping alert rules', async () => {
	await expect(
		api.presets.delete({
			savedJobSettingsId: 1,
			body: { organisationId: 1, savedJobSettingsId: 2 },
		}),
	).rejects.toThrow(/Invalid/);
	const alert = { threshold: 2, never: true } as const;
	await expect(
		api.jobs.update({ jobId: 3, body: { alert_on_error: alert } }),
	).rejects.toThrow(/Invalid/);
});

it('sends the inclusive 24-hour start time and rejects later hours', async () => {
	const preset = (start_time: number) => ({
		body: {
			organisationId: 1,
			settings: {
				name: 'Evening',
				settings: {
					interval: '10080',
					advanced_schedule: { start_time, stop_time: 24, active_days: [1] },
				},
			},
		},
	});
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ savedJobSettingsId: 4 }));
	await expect(api.presets.create(preset(24))).resolves.toEqual({
		savedJobSettingsId: 4,
	});
	expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual(
		preset(24).body,
	);
	await expect(api.presets.create(preset(25))).rejects.toThrow(/input/);
	expect(wire).toHaveBeenCalledTimes(1);
});
