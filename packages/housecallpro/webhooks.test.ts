import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { housecallpro } from './index';

const secret = randomBytes(32).toString('hex');
const contract = housecallpro().webhookContract!;
const url = 'https://example.org/hooks/housecallpro';
function signed(name: string) {
	const rawBody = JSON.stringify({
		event: name,
		company_id: 'org_1',
		event_occurred_at: '2026-04-01T00:00:00Z',
		[name.split('.')[0] ?? 'job']: { id: 'ref_123', email: 'sensitive' },
	});
	const time = String(Math.floor(Date.now() / 1000));
	const headers = {
		'api-timestamp': time,
		'api-signature': createHmac('sha256', secret)
			.update(time + '.' + rawBody)
			.digest('hex'),
	};

	return { url, headers, rawBody, query: {} };
}
it.each(
	Object.entries({
		'job.created': 'jobs.created',
		'job.updated': 'jobs.updated',
		'job.canceled': 'jobs.canceled',
		'job.completed': 'jobs.completed',
		'job.deleted': 'jobs.deleted',
		'job.on_my_way': 'jobs.onMyWay',
		'job.paid': 'jobs.paid',
		'job.scheduled': 'jobs.scheduled',
		'job.started': 'jobs.started',
		'customer.created': 'customers.created',
		'customer.updated': 'customers.updated',
		'customer.deleted': 'customers.deleted',
		'estimate.created': 'estimates.created',
		'estimate.updated': 'estimates.updated',
		'estimate.scheduled': 'estimates.scheduled',
		'estimate.on_my_way': 'estimates.onMyWay',
		'estimate.copy_to_job': 'estimates.copyToJob',
		'estimate.sent': 'estimates.sent',
		'estimate.completed': 'estimates.completed',
		'lead.created': 'leads.created',
		'lead.deleted': 'leads.deleted',
		'lead.converted': 'leads.converted',
		'lead.lost': 'leads.lost',
		'lead.updated': 'leads.updated',
		'invoice.created': 'invoices.created',
		'invoice.paid': 'invoices.paid',
		'invoice.sent': 'invoices.sent',
		'invoice.canceled': 'invoices.canceled',
		'invoice.voided': 'invoices.voided',
		'invoice.amount_updated': 'invoices.amountUpdated',
	}),
)('authenticates and routes %s', async (name, path) => {
	const request = signed(name);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(path);
	expect(
		await contract.verify(
			{ ...request, rawBody: request.rawBody + ' ' },
			secret,
		),
	).toBe(false);
	expect(await contract.verify(request, '')).toBe(false);
	expect(await contract.verify(request, randomBytes(32).toString('hex'))).toBe(
		false,
	);
	const [group, action] = path.split('.');
	if (!group || !action) throw new Error('Bad event name');
	const after = jest.fn();
	const before = jest.fn((ctx, args) => ({ ctx, args }));
	const app = createCorsair({
		plugins: [
			housecallpro({
				webhookSecret: secret,
				webhookHooks: { [group]: { [action]: { after, before } } },
			}),
		],
	});
	expect(
		housecallpro().pluginWebhookMatcher?.({
			headers: request.headers,
			body: request.rawBody,
		}),
	).toBe(true);
	const result = await processWebhook(
		app,
		request.headers,
		request.rawBody,
		undefined,
		{ plugin: 'housecallpro' },
	);
	expect(result).toMatchObject({
		plugin: 'housecallpro',
		action: path,
		response: { success: true },
	});
	expect(before).toHaveBeenCalledTimes(1);
	expect(JSON.stringify(before.mock.calls[0]?.[1].payload)).not.toContain(
		'sensitive',
	);
	expect(JSON.stringify(after.mock.calls[0]?.[1].data)).not.toContain(
		'sensitive',
	);
	await processWebhook(app, request.headers, request.rawBody + ' ', undefined, {
		plugin: 'housecallpro',
	});
	expect(before).toHaveBeenCalledTimes(1);
});

it('rejects even a valid digest for an old timestamp', async () => {
	const r = signed('job.created');
	const time = String(Math.floor(Date.now() / 1000) - 360);
	r.headers = {
		'api-timestamp': time,
		'api-signature': createHmac('sha256', secret)
			.update(time + '.' + r.rawBody)
			.digest('hex'),
	};
	expect(await contract.verify(r, secret)).toBe(false);
});

it('does not run hooks for a valid signature belonging to another company', async () => {
	const request = signed('job.created');
	const before = jest.fn((ctx, args) => ({ ctx, args }));
	const after = jest.fn();
	const company = jest.fn((_tenant: string) => 'org_2');
	const app = createCorsair({
		plugins: [
			housecallpro({
				webhookSecret: secret,
				webhookCompanyId: company,
				webhookHooks: { jobs: { created: { before, after } } },
			}),
		],
	});
	const result = await processWebhook(
		app,
		request.headers,
		request.rawBody,
		undefined,
		{ plugin: 'housecallpro' },
	);
	expect(result).toMatchObject({
		response: { success: false, statusCode: 401 },
	});
	expect(company).toHaveBeenCalledWith('default');
	expect(before).not.toHaveBeenCalled();
	expect(after).not.toHaveBeenCalled();
});
