import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { pulumi } from './index';
import { events, webhookSchemas } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = pulumi({ webhookSecret: secret });
const client = createCorsair({ plugins: [plugin] });
const contract = plugin.webhookContract!;
const deliveries = {
	stack: {
		user: {
			name: 'Morty Smith',
			githubLogin: 'morty',
			avatarUrl: 'https://crazy-adventures.net/morty.png',
		},
		organization: {
			name: 'Crazy Adventures',
			githubLogin: 'crazy-adventures',
			avatarUrl: 'https://crazy-adventures.net/logo.png',
		},
		action: 'created',
		projectName: 'website',
		stackName: 'website-prod',
	},
	update: {
		user: {
			name: 'Morty Smith',
			githubLogin: 'morty',
			avatarUrl: 'https://crazy-adventures.net/morty.png',
		},
		organization: {
			name: 'Crazy Adventures',
			githubLogin: 'crazy-adventures',
			avatarUrl: 'https://crazy-adventures.net/logo.png',
		},
		projectName: 'website',
		stackName: 'website-prod',
		updateUrl:
			'https://app.pulumi.com/crazy-adventures/website/website-prod/updates/42',
		kind: 'refresh',
		result: 'succeeded',
		resourceChanges: { update: 3, delete: 1, 'update-replace': 2 },
		isPreview: false,
	},
	deployment: {
		user: {
			name: 'Morty Smith',
			githubLogin: 'morty',
			avatarUrl: 'https://crazy-adventures.net/morty.png',
		},
		organization: {
			name: 'Crazy Adventures',
			githubLogin: 'crazy-adventures',
			avatarUrl: 'https://crazy-adventures.net/logo.png',
		},
		projectName: 'website',
		stackName: 'website-prod',
		deploymentUrl:
			'https://app.pulumi.com/crazy-adventures/website/website-prod/deployments/127',
		version: 127,
		operation: 'update',
		status: 'running',
	},
	drift: {
		user: {
			name: 'Morty Smith',
			githubLogin: 'morty',
			avatarUrl: 'https://crazy-adventures.net/morty.png',
		},
		organization: {
			name: 'Crazy Adventures',
			githubLogin: 'crazy-adventures',
			avatarUrl: 'https://crazy-adventures.net/logo.png',
		},
		projectName: 'website',
		stackName: 'website-prod',
		driftDetected: true,
		driftRunId: '11bf162b-d9d5-4715-8f88-20dcd0e0b167',
		status: 'succeeded',
		resourceChanges: { update: 3, delete: 1 },
		referenceUrl:
			'https://app.pulumi.com/crazy-adventures/website/website-prod/deployments/127',
	},
	remediation: {
		user: {
			name: 'Morty Smith',
			githubLogin: 'morty',
			avatarUrl: 'https://crazy-adventures.net/morty.png',
		},
		organization: {
			name: 'Crazy Adventures',
			githubLogin: 'crazy-adventures',
			avatarUrl: 'https://crazy-adventures.net/logo.png',
		},
		projectName: 'website',
		stackName: 'website-prod',
		status: 'succeeded',
		resourceChanges: { update: 3, delete: 1 },
		referenceUrl:
			'https://app.pulumi.com/crazy-adventures/website/website-prod/deployments/128',
	},
	findings: {
		organization: {
			name: 'Crazy Adventures',
			githubLogin: 'crazy-adventures',
			avatarUrl: 'https://crazy-adventures.net/logo.png',
		},
		transition: 'opened',
		projectName: 'website',
		stackName: 'website-prod',
		updateVersion: 42,
		page: 1,
		pages: 1,
		findings: [
			{
				findingID: '3f1c2a9e-5b7d-4e8a-9c61-0d2b4f6a8e13',
				findingURL:
					'https://app.pulumi.com/crazy-adventures/insights/policy/findings/issues/3f1c2a9e-5b7d-4e8a-9c61-0d2b4f6a8e13',
				status: 'open',
				policy: 's3-no-public-read',
				policyPack: 'aws-compliance',
				policyPackTag: '1.2.0',
				severity: 'high',
				level: 'mandatory',
				kind: 'preventative',
				resource:
					'urn:pulumi:website-prod::website::aws:s3/bucketV2:BucketV2::site-bucket',
				firstSeenAt: '2026-12-15T18:04:11Z',
				lastSeenAt: '2026-12-15T18:04:11Z',
				reopenCount: 0,
				message: 'Bucket allows public read access.',
				exceptions: ['EXC-42'],
			},
		],
	},
} as const;
function delivery(event: keyof typeof deliveries) {
	const rawBody = JSON.stringify({
		...deliveries[event],
		privateField: 'private@example.org',
	});
	const headers = {
		'Pulumi-Webhook-Kind': {
			stack: 'stack',
			update: 'stack_update',
			deployment: 'deployment',
			drift: 'drift_detection',
			remediation: 'drift_remediation',
			findings: 'policy_finding',
		}[event],
		'pulumi-webhook-signature':
			'' + createHmac('sha256', secret).update(rawBody).digest('hex'),
	};
	return { rawBody, headers, query: {}, url: 'https://example.org/callback' };
}
it.each(Object.entries(events))(
	'accepts a signed %s and routes it to %s',
	async (event, action) => {
		const req = delivery(event as keyof typeof deliveries);
		expect(await contract.verify(req, secret)).toBe(true);
		expect(contract.eventName(req)).toBe(action);
		const incoming = webhookSchemas[action]!.payload.parse(
			JSON.parse(req.rawBody),
		);
		expect(incoming).not.toHaveProperty('eventKind');
		const result = await processWebhook(client, req.headers, req.rawBody);
		expect(result).toMatchObject({
			plugin: 'pulumi',
			action,
			response: { success: true },
		});
		expect(JSON.stringify(result.response)).not.toContain(
			'private@example.org',
		);
	},
);
it('rejects forgeries, malformed JSON, duplicate and missing signature headers', async () => {
	const req = delivery('stack');
	expect(
		await contract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret),
	).toBe(false);
	expect(await contract.verify(req, secret + 'x')).toBe(false);
	expect(await contract.verify(req, '')).toBe(false);
	expect(await contract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(
		await contract.verify(
			{
				...req,
				headers: { ...req.headers, 'PULUMI-WEBHOOK-SIGNATURE': 'other' },
			},
			secret,
		),
	).toBe(false);
	expect(contract.eventName({ ...req, rawBody: '{}' })).toBeNull();
	expect(await contract.verify({ ...req, rawBody: '{' }, secret)).toBe(false);
});
it('returns the provider delivery and update IDs without the URL', async () => {
	const req = delivery('update');
	const after = jest.fn();
	const hooked = createCorsair({
		plugins: [
			pulumi({
				webhookSecret: secret,
				webhookHooks: { stack: { update: { after } } },
			}),
		],
	});
	await processWebhook(
		hooked,
		{ ...req.headers, 'Pulumi-Webhook-ID': 'delivery-1' },
		req.rawBody,
	);
	expect(after.mock.calls[0]![1]).toMatchObject({
		success: true,
		data: { resourceId: '42', deliveryId: 'delivery-1' },
	});
	expect(JSON.stringify(after.mock.calls[0]![1])).not.toContain('updateUrl');
});
it('accepts signed Discovery findings without stack identity', async () => {
	const rawBody = JSON.stringify({
		organization: {},
		transition: 'opened',
		findings: [],
	});
	const headers = {
		'Pulumi-Webhook-Kind': 'policy_finding',
		'Pulumi-Webhook-Signature': createHmac('sha256', secret)
			.update(rawBody)
			.digest('hex'),
	};
	const result = await processWebhook(client, headers, rawBody);
	expect(result).toMatchObject({
		action: 'stack.findings',
		response: { success: true },
	});
});
it('invokes the configured event callback through core', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			pulumi({
				webhookSecret: secret,
				webhookHooks: { stack: { changed: { after } } },
			}),
		],
	});
	const req = delivery('stack');
	await processWebhook(app, req.headers, req.rawBody);
	expect(after).toHaveBeenCalledTimes(1);
});
it('rejects forged deliveries before a caller can skip the handler', async () => {
	const before = jest.fn((ctx, args) => ({
		ctx,
		args,
		continue: false as const,
	}));
	const hooked = createCorsair({
		plugins: [
			pulumi({
				webhookSecret: secret,
				webhookHooks: { stack: { changed: { before } } },
			}),
		],
	});
	const req = delivery('stack');
	await processWebhook(hooked, req.headers, req.rawBody + ' ');
	expect(before).not.toHaveBeenCalled();
	await processWebhook(hooked, req.headers, req.rawBody);
	expect(before).toHaveBeenCalledTimes(1);
});

it.each(['ping', 'policy_violation', 'environment'])(
	'verifies but does not route signed %s',
	async (kind) => {
		const rawBody = '{}';
		const headers = {
			'Pulumi-Webhook-Kind': kind,
			'Pulumi-Webhook-Signature': createHmac('sha256', secret)
				.update(rawBody)
				.digest('hex'),
		};
		const request = { ...delivery('update'), headers, rawBody };
		expect(await contract.verify(request, secret)).toBe(true);
		expect(contract.eventName(request)).toBeNull();
	},
);
it('distinguishes a preview from an update', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			pulumi({
				webhookSecret: secret,
				webhookHooks: { stack: { update: { after } } },
			}),
		],
	});
	const rawBody = JSON.stringify({
		...deliveries.update,
		kind: 'refresh',
		isPreview: true,
	});
	await processWebhook(
		app,
		{
			'Pulumi-Webhook-Kind': 'stack_preview',
			'Pulumi-Webhook-Signature': createHmac('sha256', secret)
				.update(rawBody)
				.digest('hex'),
		},
		rawBody,
	);
	expect(after.mock.calls[0]![1]).toMatchObject({
		data: { kind: 'refresh', isPreview: true },
	});
});
