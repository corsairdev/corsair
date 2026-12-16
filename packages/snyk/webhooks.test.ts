import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { snyk } from './index';
import {
	matchSnykTenantWebhook,
	matchSnykWebhook,
	snykEventOf,
	snykWebhooks,
	verifySnykSignature,
} from './webhooks';

// Deliveries as documented in "Webhook events and payloads"
// (https://docs.snyk.io/developer-tools/snyk-api/using-specific-snyk-apis/webhooks-apis/webhooks):
// X-Snyk-Event names the event and its payload version, X-Hub-Signature is
// `sha256=` and the HMAC-SHA256 of the raw body keyed with the webhook's
// secret. The docs' sample signature is a placeholder (40 hex digits), so the
// signatures here are computed.

const SECRET = 'acme-snyk-webhook-secret';
const ORG = 'a04d9cbd-ae6e-44af-b573-0556b0ad4bd2';

function delivery(event: string, payload: object, secret = SECRET) {
	const body = JSON.stringify(payload);
	return {
		body,
		headers: {
			'content-type': 'application/json',
			'user-agent': 'Snyk-Webhooks/044aadd',
			'x-snyk-event': event,
			'x-snyk-transport-id': '998fe884-18a0-45db-8ae0-e379eea3bc0a',
			'x-snyk-timestamp': '2020-09-25T15:27:53Z',
			'x-hub-signature': `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`,
		},
	};
}

const PING = { webhookId: 'd3cf26b3-2d77-497b-bce2-23b33cc15362' };

const SNAPSHOT = {
	project: {
		name: 'snyk/goof',
		id: 'af137b96-6966-46c1-826b-2e79ac49bbd9',
		created: '2018-10-29T09:50:54.014Z',
		origin: 'github',
		type: 'maven',
		readOnly: false,
		testFrequency: 'daily',
		totalDependencies: 42,
		issueCountsBySeverity: { low: 13, medium: 8, high: 4, critical: 5 },
		remoteRepoUrl: 'https://github.com/snyk/goof.git',
		lastTestedDate: '2019-02-05T08:54:07.704Z',
		browseUrl: `https://app.snyk.io/org/${ORG}/project/af137b96-6966-46c1-826b-2e79ac49bbd9`,
		isMonitored: false,
		branch: null,
		targetReference: null,
		tags: [{ key: 'team', value: 'payments' }],
		attributes: {
			criticality: ['high'],
			environment: ['backend'],
			lifecycle: ['development'],
		},
		remediation: { upgrade: {}, patch: {}, pin: {} },
	},
	org: {
		name: 'My Org',
		id: ORG,
		slug: 'my-org',
		url: 'https://api.snyk.io/v1/org/my-org',
		created: '2020-11-18T10:39:00.983Z',
	},
	group: { name: 'ACME Inc.', id: 'a060a49f-636e-480f-9e14-38e773b2a97f' },
	newIssues: [
		{
			id: 'npm:ms:20170412',
			issueType: 'vuln',
			pkgName: 'ms',
			pkgVersions: ['1.0.0'],
			issueData: {
				id: 'npm:ms:20170412',
				title: 'Regular Expression Denial of Service (ReDoS)',
				severity: 'low',
				url: 'https://snyk.io/vuln/npm:ms:20170412',
				identifiers: {
					CVE: [],
					CWE: ['CWE-400'],
					ALTERNATIVE: ['SNYK-JS-MS-10509'],
				},
				exploitMaturity: 'no-known-exploit',
				CVSSv3: 'CVSS:3.0/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:N/A:L',
				cvssScore: 3.7,
				language: 'js',
			},
			isPatched: false,
			isIgnored: false,
			fixInfo: {
				isUpgradable: false,
				isPinnable: false,
				isPatchable: true,
				nearestFixedInVersion: '2.0.0',
			},
			priority: {
				score: 399,
				factors: [{ name: 'isFixable', description: 'Has a fix available' }],
			},
		},
	],
	removedIssues: [],
};

describe('signature', () => {
	it('accepts the HMAC-SHA256 of the raw body under the stored secret, used whole (Y90)', () => {
		const { body, headers } = delivery('ping/v0', PING);
		const signature = headers['x-hub-signature'];
		expect(verifySnykSignature(body, signature, SECRET)).toBe(true);
		// The stored value is one secret: it is never split on spaces.
		expect(verifySnykSignature(body, signature, `old-secret ${SECRET}`)).toBe(
			false,
		);
		const spaced = 'acme snyk secret';
		const signedSpaced = `sha256=${createHmac('sha256', spaced).update(body).digest('hex')}`;
		expect(verifySnykSignature(body, signedSpaced, spaced)).toBe(true);
		expect(verifySnykSignature(body, signedSpaced, 'acme')).toBe(false);
		expect(verifySnykSignature(body, signature, 'another-secret')).toBe(false);
		expect(verifySnykSignature(`${body} `, signature, SECRET)).toBe(false);
		expect(
			verifySnykSignature(body, signature.replace('sha256=', ''), SECRET),
		).toBe(false);
		expect(verifySnykSignature(body, undefined, SECRET)).toBe(false);
	});
});

describe('matching', () => {
	it('knows a Snyk delivery by X-Snyk-Event or its User-Agent', () => {
		const { headers, body } = delivery('ping/v0', PING);
		expect(matchSnykWebhook({ headers, body })).toBe(true);
		expect(
			matchSnykWebhook({
				headers: { 'user-agent': 'Snyk-Webhooks/044aadd' },
				body,
			}),
		).toBe(true);
		expect(
			matchSnykWebhook({ headers: { 'user-agent': 'curl/8.0' }, body }),
		).toBe(false);
	});

	it('names the event without its payload version, from the header or else the body', () => {
		const snapshot = delivery('project_snapshot/v0', SNAPSHOT);
		expect(
			snykEventOf({ rawBody: snapshot.body, headers: snapshot.headers }),
		).toBe('project_snapshot');
		expect(snykEventOf({ rawBody: snapshot.body })).toBe('project_snapshot');
		expect(snykEventOf({ rawBody: JSON.stringify(PING) })).toBe('ping');
		expect(snykEventOf({ rawBody: '{}' })).toBeUndefined();
	});

	it("routes a snapshot by its organization's id; a ping names none", () => {
		const snapshot = delivery('project_snapshot/v0', SNAPSHOT);
		expect(matchSnykTenantWebhook(snapshot)).toEqual({
			linkType: 'org_id',
			externalId: ORG,
		});
		expect(matchSnykTenantWebhook(delivery('ping/v0', PING))).toBeNull();
	});
});

describe('processWebhook', () => {
	const corsair = () =>
		createCorsair({ plugins: [snyk({ webhookSecret: SECRET })] });

	it('accepts a signed project snapshot and parses its payload', async () => {
		const { headers, body } = delivery('project_snapshot/v0', SNAPSHOT);
		await expect(
			processWebhook(corsair(), headers, body),
		).resolves.toMatchObject({
			plugin: 'snyk',
			action: 'projects.snapshotCreated',
			response: { success: true },
		});
		const parsed = await snykWebhooks.projects.snapshotCreated.handler(
			{ key: SECRET } as never,
			{ headers, body: JSON.parse(body), rawBody: body } as never,
		);
		expect(parsed).toMatchObject({
			success: true,
			data: {
				project: {
					id: 'af137b96-6966-46c1-826b-2e79ac49bbd9',
					name: 'snyk/goof',
				},
				org: { id: ORG },
				newIssues: [
					{
						id: 'npm:ms:20170412',
						issueData: { severity: 'low', cvssScore: 3.7 },
					},
				],
				removedIssues: [],
			},
		});
	});

	it('accepts a signed ping and parses its payload', async () => {
		const { headers, body } = delivery('ping/v0', PING);
		await expect(
			processWebhook(corsair(), headers, body),
		).resolves.toMatchObject({
			action: 'webhooks.pinged',
			response: { success: true },
		});
		await expect(
			snykWebhooks.webhooks.pinged.handler(
				{ key: SECRET } as never,
				{ headers, body: PING, rawBody: body } as never,
			),
		).resolves.toEqual({ success: true, data: PING });
	});

	it('refuses a delivery signed with another secret', async () => {
		const { headers, body } = delivery('ping/v0', PING, 'not-the-secret');
		await expect(
			processWebhook(corsair(), headers, body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	});

	it('refuses a signed snapshot whose body does not match the payload', async () => {
		const { headers, body } = delivery('project_snapshot/v0', {
			project: { id: 'af137b96-6966-46c1-826b-2e79ac49bbd9' },
			org: { id: ORG, name: 'My Org' },
		});
		await expect(
			processWebhook(corsair(), headers, body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 400 },
		});
	});
});
