import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { cloudsmithEndpointMeta } from './endpoints/catalog';
import type { CloudsmithContext, CloudsmithKeyBuilderContext } from './index';
import { cloudsmith, createCloudsmithOperation } from './index';
import {
	cloudsmithWebhooks,
	matchCloudsmithTenantWebhook,
	matchCloudsmithWebhook,
	verifyCloudsmithSignature,
} from './webhooks';
import { cloudsmithTagsUpdatedPayload } from './webhooks/events';

// Hand-written wire cases with literal URLs, bodies and answers from
// Cloudsmith's API docs (https://docs.cloudsmith.com/api; specs at
// https://api.cloudsmith.io/v1/swagger/?format=openapi and
// https://api.cloudsmith.io/v2/openapi/?format=json) and the 12-08 live check
// on a free workspace (ids and names replaced).

const KEY = '4c7d2e9a1b8f3c6d5e0a7b2c9d4e1f8a3b6c0d5e';
const API = 'https://api.cloudsmith.io';
const WORKSPACE = 'acme-corp';
const REPO = 'packages';
const PACKAGE_SLUG = 'Xk3pQ9rT2vLm';
const WEBHOOK_SLUG = 'Wb7nR2kP4sQx';

const ctx = (extra = {}) =>
	({
		key: KEY,
		options: {},
		$getAccountId: async () => 'test-account',
		...extra,
	}) as CloudsmithContext;

const headersOf = (call: unknown[] | undefined) =>
	new Headers((call?.[1] as RequestInit | undefined)?.headers);

afterEach(() => {
	jest.restoreAllMocks();
	jest.useRealTimers();
});

/** A raw package as Cloudsmith answered it live (12-08), names and ids replaced. */
const PACKAGE = {
	architectures: [],
	cdn_url: null,
	checksum_md5: '',
	checksum_sha1: '',
	checksum_sha256: '',
	checksum_sha512: '',
	dependencies_checksum_md5: null,
	dependencies_url: `${API}/v1/packages/${WORKSPACE}/${REPO}/${PACKAGE_SLUG}/dependencies/`,
	description: 'Checkout page assets',
	display_name: 'checkout-assets',
	display_source: 'manual_upload',
	distro: null,
	distro_version: null,
	downloads: 0,
	epoch: null,
	extension: '.txt',
	filename: 'checkout-assets.txt',
	filepath: null,
	files: [],
	format: 'raw',
	format_url: `${API}/v1/formats/raw/`,
	freeable_storage: 0,
	fully_qualified_name: 'checkout-assets',
	identifier_perm: PACKAGE_SLUG,
	identifiers: { name: 'checkout-assets' },
	indexed: false,
	is_cancellable: true,
	is_copyable: false,
	is_deleteable: true,
	is_downloadable: false,
	is_hidden: false,
	is_moveable: false,
	is_quarantinable: false,
	is_quarantined: false,
	is_resyncable: false,
	is_security_scannable: false,
	is_sync_awaiting: true,
	is_sync_completed: false,
	is_sync_failed: false,
	is_sync_in_flight: true,
	is_sync_in_progress: false,
	license: null,
	name: 'checkout-assets',
	namespace: WORKSPACE,
	namespace_url: `${API}/v1/namespaces/${WORKSPACE}/`,
	num_files: 0,
	osi_approved: false,
	package_type: 1,
	policy_violated: false,
	raw_license: null,
	release: null,
	release_notes: null,
	repository: REPO,
	repository_url: `${API}/v1/repos/${WORKSPACE}/${REPO}/`,
	security_scan_completed_at: null,
	security_scan_started_at: null,
	security_scan_status: 'Awaiting Security Scan',
	security_scan_status_updated_at: null,
	self_html_url: `https://cloudsmith.io/~${WORKSPACE}/repos/${REPO}/packages/detail/raw/checkout-assets/1.0.0/id=${PACKAGE_SLUG}/`,
	self_url: `${API}/v1/packages/${WORKSPACE}/${REPO}/${PACKAGE_SLUG}/`,
	self_webapp_url: `https://app.cloudsmith.com/${WORKSPACE}/r/${REPO}/raw/checkout-assets/1.0.0/${PACKAGE_SLUG}`,
	signature_url: null,
	size: 0,
	slug: 'checkout-assetstxt-yt2z',
	slug_perm: PACKAGE_SLUG,
	spdx_license: null,
	stage: 0,
	stage_str: 'Unknown Stage',
	stage_updated_at: '2026-12-08T22:13:15.411773Z',
	status: 2,
	status_reason: null,
	status_str: 'Queued',
	status_updated_at: '2026-12-08T22:13:15.411777Z',
	status_url: `${API}/v1/packages/${WORKSPACE}/${REPO}/${PACKAGE_SLUG}/status/`,
	store_path: null,
	subtype: 'file',
	summary: 'checkout-assets',
	sync_finished_at: null,
	sync_progress: 0,
	tags: {},
	tags_automatic: {},
	tags_immutable: {},
	tags_static: { extension: ['txt'], new: ['new'], subtype: ['file'] },
	type_display: 'file',
	uploaded_at: '2026-12-08T22:13:15.411787Z',
	uploader: 'jordan-lee',
	uploader_url: `${API}/v1/users/profile/jordan-lee/`,
	version: '1.0.0',
	version_orig: '1.0.0',
	vulnerability_scan_results_url: `${API}/v1/vulnerabilities/${WORKSPACE}/${REPO}/${PACKAGE_SLUG}/`,
};

it('lists packages with page, page_size, query and sort, the key in X-Api-Key and no Authorization header', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json([PACKAGE]));
	const result = await createCloudsmithOperation('packages.list')(ctx(), {
		owner: WORKSPACE,
		repo: REPO,
		page: 2,
		page_size: 25,
		query: 'format:raw tag:latest',
		sort: '-date',
	});
	expect(result).toEqual([PACKAGE]);
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		`${API}/v1/packages/${WORKSPACE}/${REPO}/?page=2&page_size=25&query=format%3Araw%20tag%3Alatest&sort=-date`,
	);
	const headers = headersOf(fetch.mock.calls[0]);
	expect(headers.get('x-api-key')).toBe(KEY);
	expect(headers.get('authorization')).toBeNull();
});

it('creates a private repository with the documented JSON body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json(
				{ name: 'Packages', slug: REPO, repository_type_str: 'Private' },
				{ status: 201 },
			),
		);
	await createCloudsmithOperation('repos.create')(ctx(), {
		owner: WORKSPACE,
		name: 'Packages',
		slug: REPO,
		repository_type_str: 'Private',
		description: 'Build artifacts',
	});
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		`${API}/v1/repos/${WORKSPACE}/`,
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		name: 'Packages',
		slug: REPO,
		repository_type_str: 'Private',
		description: 'Build artifacts',
	});
});

it("puts Cloudsmith's per-field reasons (`fields`) in the message, not only `detail`, and leaves the key out", async () => {
	// The live 422 for upstreams.generic.create with a host Cloudsmith does not allow (12-08).
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				code: 'invalid',
				detail: 'Invalid input.',
				fields: { upstream_url: ['This upstream URL is not permitted.'] },
			},
			{ status: 422 },
		),
	);
	const outcome = await createCloudsmithOperation('upstreams.generic.create')(
		ctx(),
		{
			owner: WORKSPACE,
			identifier: REPO,
			name: 'vendor-files',
			upstream_url: 'https://downloads.acme-corp.test',
		},
	).catch((error: unknown) => error);
	expect(outcome).toBeInstanceOf(ApiError);
	expect((outcome as ApiError).status).toBe(422);
	expect((outcome as Error).message).toBe(
		'Cloudsmith 422: Invalid input. upstream_url: This upstream URL is not permitted.',
	);
	expect(JSON.stringify(outcome)).not.toContain(KEY);
});

it('explains why a skills upstream needs Cache Only mode (the live 422 names the field)', async () => {
	// The live 422 for upstreams.skills.create in Proxy Only mode (12-08).
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				code: 'invalid',
				detail: 'Invalid input.',
				fields: {
					mode: [
						'A GitHub upstream serves skills only once they are cached, so it must use Cache Only mode.',
					],
				},
			},
			{ status: 422 },
		),
	);
	const outcome = await createCloudsmithOperation('upstreams.skills.create')(
		ctx(),
		{
			owner: WORKSPACE,
			identifier: REPO,
			name: 'team-skills',
			upstream_url: 'https://github.com/acme-corp/skills',
			mode: 'Proxy Only',
		},
	).catch((error: unknown) => error);
	expect((outcome as Error).message).toBe(
		'Cloudsmith 422: Invalid input. mode: A GitHub upstream serves skills only once they are cached, so it must use Cache Only mode.',
	);
});

it('returns a 429 at once with the reset from X-RateLimit-Reset, never sleeping until it (X59)', async () => {
	// The live window resets about five minutes out (12-08): core would sleep
	// that long, so the 429 goes back to the caller with the reset instead.
	const now = 1796768842 * 1000 + 980;
	jest.useFakeTimers({ now });
	const reset = 1796768842 + 300;
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{ detail: 'Request was throttled. Expected available in 300 seconds.' },
			{
				status: 429,
				headers: {
					'X-RateLimit-Interval': '0',
					'X-RateLimit-Limit': '50000',
					'X-RateLimit-Remaining': '0',
					'X-RateLimit-Reset': String(reset),
				},
			},
		),
	);
	const error = await createCloudsmithOperation('repos.list')(ctx(), {}).catch(
		(caught: unknown) => caught,
	);
	expect(fetch).toHaveBeenCalledTimes(1);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 429,
		rateLimitReset: reset * 1000,
		retryAfter: reset * 1000 - now,
		rateLimitRemaining: 0,
		rateLimitLimit: 50000,
	});
	expect((error as Error).message).toContain(
		'Expected available in 300 seconds',
	);
});

it('reads quota percentages as numbers in `raw` and as text in `display`, as Cloudsmith answers them', async () => {
	// quota.get on the free plan (12-08); the spec types the raw percentages as decimal strings.
	const QUOTA = {
		usage: {
			raw: {
				bandwidth: {
					used: 0,
					configured: 21474836480,
					plan_limit: 1073741824,
					percentage_used: 0.0,
				},
				storage: {
					used: 36,
					used_pre_deduplication: 36,
					peak: 36,
					configured: 4294967296,
					plan_limit: 524288000,
					percentage_used: 0.0,
				},
			},
			display: {
				bandwidth: {
					used: '0 B',
					configured: '20 GB',
					plan_limit: '1 GB',
					percentage_used: '0.0%',
				},
				storage: {
					used: '36 B',
					used_pre_deduplication: '36 B',
					peak: '36 B',
					configured: '4 GB',
					plan_limit: '500 MB',
					percentage_used: '0.0%',
				},
			},
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(QUOTA));
	await expect(
		createCloudsmithOperation('quota.get')(ctx(), { owner: WORKSPACE }),
	).resolves.toEqual(QUOTA);
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		`${API}/v1/quota/${WORKSPACE}/`,
	);
});

it('reads the quota history with numeric raw percentages', async () => {
	const HISTORY = {
		history: [
			{
				start: '2026-12-08 22:06:18+00:00',
				end: '2026-12-22 22:06:18+00:00',
				days: 14,
				plan: 'Package (Core)',
				raw: {
					uploaded: { used: 36, limit: null, percentage: 0.0 },
					downloaded: { used: 0, limit: 21474836480, percentage: 0.0 },
					storage_used: {
						used: 36,
						peak: 36,
						limit: 4294967296,
						percentage: 0.0,
					},
				},
				display: {
					uploaded: { used: '36 B', limit: 'Unlimited', percentage: '∞' },
					downloaded: { used: '0 B', limit: '20 GB', percentage: '0.0%' },
					storage_used: {
						used: '36 B',
						peak: '36 B',
						limit: '4 GB',
						percentage: '0.0%',
					},
				},
			},
		],
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json(HISTORY));
	await expect(
		createCloudsmithOperation('quota.getHistory')(ctx(), { owner: WORKSPACE }),
	).resolves.toEqual(HISTORY);
});

it("reads a package's vulnerability counts as one object (each null before a scan), not a list", async () => {
	const COUNTS = {
		total: null,
		malware: null,
		critical: null,
		high: null,
		medium: null,
		low: null,
		unknown: null,
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(COUNTS));
	await expect(
		createCloudsmithOperation('packages.getVulnerabilityCounts')(ctx(), {
			package_slug_perm: PACKAGE_SLUG,
		}),
	).resolves.toEqual(COUNTS);
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		`${API}/v2/packages/${PACKAGE_SLUG}/vulnerabilities/counts/`,
	);
});

it('asks for entitlement tokens in clear only with show_tokens', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json([]));
	await createCloudsmithOperation('entitlements.list')(ctx(), {
		owner: WORKSPACE,
		repo: REPO,
		show_tokens: true,
	});
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		`${API}/v1/entitlements/${WORKSPACE}/${REPO}/?show_tokens=true`,
	);
});

it('refuses a path value that would climb to another route', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createCloudsmithOperation('packages.get')(ctx(), {
			owner: WORKSPACE,
			repo: '..',
			identifier: PACKAGE_SLUG,
		}),
	).rejects.toThrow('Invalid Cloudsmith path value');
	expect(fetch).not.toHaveBeenCalled();
});

it('deletes a package with DELETE on its route and reads the 204 as success', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		createCloudsmithOperation('packages.delete')(ctx(), {
			owner: WORKSPACE,
			repo: REPO,
			identifier: PACKAGE_SLUG,
		}),
	).resolves.toEqual({ success: true });
	expect(String(fetch.mock.calls[0]?.[0])).toBe(
		`${API}/v1/packages/${WORKSPACE}/${REPO}/${PACKAGE_SLUG}/`,
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('DELETE');
	expect(fetch.mock.calls[0]?.[1]?.body ?? null).toBeNull();
});

it('refuses a package delete that answers with an HTML page instead of a 204', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			new Response('<!doctype html><title>Sign in</title>', { status: 200 }),
		);
	await expect(
		createCloudsmithOperation('packages.delete')(ctx(), {
			owner: WORKSPACE,
			repo: REPO,
			identifier: PACKAGE_SLUG,
		}),
	).rejects.toThrow('answered with a body that is not JSON');
});

describe('webhook signature key (X65: never from the agent)', () => {
	const HOOK = {
		events: ['package.created'],
		target_url: 'https://hooks.acme-corp.dev/cloudsmith',
		templates: [],
		slug_perm: WEBHOOK_SLUG,
	};
	const withSecrets = (secrets: string | null, tenantId = 'acme') =>
		ctx({ tenantId, keys: { get_webhook_signature: async () => secrets } });

	it('creates a webhook with the first stored signature key as signature_key', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(HOOK, { status: 201 }));
		await createCloudsmithOperation('webhooks.create')(
			withSecrets(' acme-signature-key-1  acme-signature-key-2 '),
			{
				owner: WORKSPACE,
				repo: REPO,
				target_url: HOOK.target_url,
				events: ['package.created'],
				templates: [],
				request_body_format: 0,
			},
		);
		expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
			target_url: HOOK.target_url,
			events: ['package.created'],
			templates: [],
			request_body_format: 0,
			signature_key: 'acme-signature-key-1',
		});
	});

	it('takes the default tenant key from the webhookSecret option', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(HOOK, { status: 201 }));
		await createCloudsmithOperation('webhooks.create')(
			ctx({
				tenantId: 'default',
				options: { webhookSecret: 'factory-signature-key' },
				keys: { get_webhook_signature: async () => 'stored-signature-key' },
			}),
			{
				owner: WORKSPACE,
				repo: REPO,
				target_url: HOOK.target_url,
				events: ['*'],
				templates: [],
			},
		);
		expect(
			JSON.parse(String(fetch.mock.calls[0]?.[1]?.body)).signature_key,
		).toBe('factory-signature-key');
	});

	it('refuses a signature_key from the caller before any request', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createCloudsmithOperation('webhooks.create')(
				withSecrets('acme-signature-key-1'),
				{
					owner: WORKSPACE,
					repo: REPO,
					target_url: HOOK.target_url,
					events: ['*'],
					templates: [],
					signature_key: 'chosen-by-the-agent',
				} as never,
			),
		).rejects.toThrow('1 unknown field');
		expect(fetch).not.toHaveBeenCalled();
	});

	it('asks for a stored signature key before creating a webhook without one', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createCloudsmithOperation('webhooks.create')(withSecrets(null), {
				owner: WORKSPACE,
				repo: REPO,
				target_url: HOOK.target_url,
				events: ['*'],
				templates: [],
			}),
		).rejects.toMatchObject({ name: 'AuthMissingError' });
		expect(fetch).not.toHaveBeenCalled();
	});

	it('updates a webhook with the stored key, and leaves the key alone when none is stored', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json(HOOK));
		const input = {
			owner: WORKSPACE,
			repo: REPO,
			identifier: WEBHOOK_SLUG,
			is_active: false,
		};
		await createCloudsmithOperation('webhooks.update')(
			withSecrets('acme-signature-key-1'),
			input,
		);
		await createCloudsmithOperation('webhooks.update')(withSecrets(''), input);
		expect(fetch.mock.calls[0]?.[1]?.method).toBe('PATCH');
		expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
			is_active: false,
			signature_key: 'acme-signature-key-1',
		});
		expect(JSON.parse(String(fetch.mock.calls[1]?.[1]?.body))).toEqual({
			is_active: false,
		});
	});

	it('keeps the stored key out of an error message', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json(
				{
					code: 'invalid',
					detail: 'Invalid input.',
					fields: { signature_key: ['acme-signature-key-1 is too weak.'] },
				},
				{ status: 422 },
			),
		);
		const error = await createCloudsmithOperation('webhooks.create')(
			withSecrets('acme-signature-key-1'),
			{
				owner: WORKSPACE,
				repo: REPO,
				target_url: HOOK.target_url,
				events: ['*'],
				templates: [],
			},
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect(String((error as Error).message)).not.toContain(
			'acme-signature-key-1',
		);
	});
});

describe('risk levels (checked against live answers 12-08)', () => {
	it.each([
		// show_tokens=true returns entitlement tokens in clear.
		['entitlements.list', 'destructive'],
		['entitlements.get', 'destructive'],
		// Upstream reads return custom header values (extra_value_1/2) in clear.
		['upstreams.npm.get', 'destructive'],
		['upstreams.python.list', 'destructive'],
		// Service and user API keys come back masked; webhook reads leave the signature key out.
		['orgs.services.get', 'read'],
		['user.apiKeys.list', 'read'],
		['webhooks.get', 'read'],
		// A public repository serves every package to anyone (X50).
		['repos.create', 'destructive'],
		['packages.validateUpload.raw', 'read'],
		// Uploads land in a repository whose visibility is set elsewhere, and republish replaces a version (X66).
		['packages.upload.raw', 'destructive'],
		['packages.upload.npm', 'destructive'],
		['packages.copy', 'destructive'],
		// action clear/remove deletes tags and is_immutable makes tags that can't be removed (CodeRabbit #3219).
		['packages.tag', 'destructive'],
		['webhooks.create', 'destructive'],
		['packages.list', 'read'],
	] as const)('%s is %s', (id, level) => {
		expect(cloudsmithEndpointMeta[id].riskLevel).toBe(level);
	});
});

describe('a named tenant', () => {
	it('uses its stored API key and signature key over the factory options; the options serve the default tenant', async () => {
		const keyBuilder = cloudsmith({
			key: 'factory-key',
			webhookSecret: 'factory-signature-key',
		}).keyBuilder as unknown as (
			ctx: CloudsmithKeyBuilderContext,
			source: 'endpoint' | 'webhook',
		) => Promise<string>;
		const keys = {
			get_api_key: async () => KEY,
			get_webhook_signature: async () => 'acme-signature-key',
		};
		const as = (tenantId: string) =>
			({ tenantId, keys }) as unknown as CloudsmithKeyBuilderContext;
		await expect(keyBuilder(as('acme'), 'endpoint')).resolves.toBe(KEY);
		await expect(keyBuilder(as('acme'), 'webhook')).resolves.toBe(
			'acme-signature-key',
		);
		await expect(keyBuilder(as('default'), 'endpoint')).resolves.toBe(
			'factory-key',
		);
		await expect(keyBuilder(as('default'), 'webhook')).resolves.toBe(
			'factory-signature-key',
		);
	});
});

describe('webhooks', () => {
	const SECRET = 'acme-cloudsmith-signature-key-1';
	const OTHER_SECRET = 'acme-cloudsmith-signature-key-2';
	const ATTEMPT_AT = '2026-12-08T22:13:15.467878+00:00';
	const USER_AGENT = `Cloudsmith-Webhook/${WORKSPACE}/${REPO}/${WEBHOOK_SLUG}`;
	/** The package.created delivery from the live check (12-08), ids and names replaced. */
	const BODY = JSON.stringify({
		data: PACKAGE,
		meta: {
			attempt_at: ATTEMPT_AT,
			event_at: '2026-12-08T22:13:15.467749+00:00',
			event_id: 'package.created',
			trigger_id: '3e1f6a2b-8c4d-4f7a-9b0e-5d2c7a1f4e8b',
			webhook_id: WEBHOOK_SLUG,
		},
	});
	/** The ping Cloudsmith sends when a webhook is created: no workspace in the body. */
	const PING = JSON.stringify({
		data: { message: 'Ping?' },
		meta: {
			attempt_at: '2026-12-08T22:13:14.621419+00:00',
			event_at: '2026-12-08T22:13:14.621282+00:00',
			event_id: 'ping',
			trigger_id: '7b2d9e4f-1a6c-4e3b-8f5d-2c9a6e1b7d40',
			webhook_id: WEBHOOK_SLUG,
		},
	});
	const sign = (body: string, secret: string) =>
		`sha1=${createHmac('sha1', secret).update(body, 'utf8').digest('hex')}`;
	const headers = (event: string, signature: string) => ({
		'content-type': 'application/json; charset=utf-8',
		'user-agent': USER_AGENT,
		'x-cloudsmith-event': event,
		'x-cloudsmith-id': '3e1f6a2b-8c4d-4f7a-9b0e-5d2c7a1f4e8b',
		'x-cloudsmith-signature': signature,
		'x-cloudsmith-version': '1.1562.4',
	});
	const request = (
		body: string,
		signature: string,
		event = 'package.created',
	) => ({
		headers: headers(event, signature),
		body,
		rawBody: body,
		payload: JSON.parse(body),
	});
	const created = cloudsmithWebhooks.packages.created;
	const handle = (secret: string, body: string, signature: string) =>
		created.handler(
			{ key: secret } as never,
			request(body, signature) as never,
		);

	beforeEach(() => {
		jest.useFakeTimers({ now: new Date('2026-12-08T22:13:20Z') });
	});

	it('verifies `sha1=` and the hex HMAC-SHA1 of the raw body, as Cloudsmith sends it (live 12-08)', async () => {
		expect(sign(BODY, SECRET)).toMatch(/^sha1=[0-9a-f]{40}$/);
		expect(verifyCloudsmithSignature(BODY, sign(BODY, SECRET), SECRET)).toBe(
			true,
		);
		// Cloudsmith's docs show the digest without the prefix: that form is accepted too.
		const bare = sign(BODY, SECRET).slice('sha1='.length);
		expect(verifyCloudsmithSignature(BODY, bare, SECRET)).toBe(true);
		await expect(
			handle(SECRET, BODY, sign(BODY, SECRET)),
		).resolves.toMatchObject({
			success: true,
			data: {
				data: { name: 'checkout-assets', namespace: WORKSPACE },
				meta: { event_id: 'package.created' },
			},
		});
	});

	it('refuses a tampered body, another key, and a missing signature with 401', async () => {
		const signature = sign(BODY, SECRET);
		const tampered = BODY.replace('checkout-assets.txt', 'payroll.txt');
		await expect(handle(SECRET, tampered, signature)).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
		await expect(handle(OTHER_SECRET, BODY, signature)).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
		await expect(handle(SECRET, BODY, '')).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
	});

	it('verifies two webhooks created with different signature keys when both are stored (X13)', async () => {
		const both = `${SECRET} ${OTHER_SECRET}`;
		await expect(handle(both, BODY, sign(BODY, SECRET))).resolves.toMatchObject(
			{
				success: true,
			},
		);
		await expect(
			handle(both, BODY, sign(BODY, OTHER_SECRET)),
		).resolves.toMatchObject({ success: true });
		await expect(
			handle(both, BODY, sign(BODY, 'a-third-key')),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});

	it('refuses a signed delivery replayed more than an hour after its attempt_at', async () => {
		jest.setSystemTime(new Date('2026-12-08T23:30:00Z'));
		await expect(
			handle(SECRET, BODY, sign(BODY, SECRET)),
		).resolves.toMatchObject({
			success: false,
			statusCode: 401,
			error: 'Stale Cloudsmith webhook delivery',
		});
	});

	it('matches each event by meta.event_id in the body and routes by the workspace in data.namespace', () => {
		const delivery = request(BODY, sign(BODY, SECRET));
		expect(matchCloudsmithWebhook(delivery)).toBe(true);
		expect(created.match(delivery)).toBe(true);
		expect(cloudsmithWebhooks.packages.deleted.match(delivery)).toBe(false);
		expect(cloudsmithWebhooks.webhooks.pinged.match(delivery)).toBe(false);
		expect(matchCloudsmithTenantWebhook(delivery)).toEqual({
			linkType: 'workspace',
			externalId: WORKSPACE,
		});
		// Not a Cloudsmith delivery: neither the event header nor its User-Agent.
		expect(matchCloudsmithWebhook({ headers: {}, body: BODY })).toBe(false);
	});

	it('routes a ping, which names no workspace in its body, by the workspace in the User-Agent', () => {
		const ping = request(PING, sign(PING, SECRET), 'ping');
		expect(cloudsmithWebhooks.webhooks.pinged.match(ping)).toBe(true);
		expect(created.match(ping)).toBe(false);
		expect(matchCloudsmithTenantWebhook(ping)).toEqual({
			linkType: 'workspace',
			externalId: WORKSPACE,
		});
	});

	it('takes a delivery Hub verified without checking its signature or age; the same delivery unverified is refused', async () => {
		jest.setSystemTime(new Date('2026-12-08T23:30:00Z'));
		const unsigned = request(BODY, '');
		await expect(
			created.handler(
				{ key: undefined } as never,
				{ ...unsigned, hubVerified: true } as never,
			),
		).resolves.toMatchObject({
			success: true,
			data: { meta: { event_id: 'package.created' } },
		});
		await expect(
			created.handler({ key: SECRET } as never, unsigned as never),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});

	// Hub stores a delivery's headers for retries without these
	// (corsairdev/hub deliver-and-record.ts UNSTORED_HEADER): a retry carries
	// X-Cloudsmith-Event and the User-Agent but no X-Cloudsmith-Signature.
	const HUB_UNSTORED_HEADER =
		/authorization|cookie|signature|secret|token|key/i;

	it.each([
		['packages.created', 'package.created', BODY],
		['webhooks.pinged', 'ping', PING],
	])(
		'routes a Hub retry of %s that carries no signature header',
		async (action, event, body) => {
			const retryHeaders = Object.fromEntries(
				Object.entries(headers(event, sign(body, SECRET))).filter(
					([name]) => !HUB_UNSTORED_HEADER.test(name),
				),
			);
			expect(retryHeaders).toEqual({
				'content-type': 'application/json; charset=utf-8',
				'user-agent': USER_AGENT,
				'x-cloudsmith-event': event,
				'x-cloudsmith-id': '3e1f6a2b-8c4d-4f7a-9b0e-5d2c7a1f4e8b',
				'x-cloudsmith-version': '1.1562.4',
			});
			const result = await processWebhook(
				createCorsair({ plugins: [cloudsmith()] }),
				retryHeaders,
				body,
				undefined,
				{ plugin: 'cloudsmith', hubVerified: true },
			);
			expect(result).toMatchObject({
				plugin: 'cloudsmith',
				action,
				response: { success: true },
			});
		},
	);
});

describe('error answers', () => {
	it("carry a fixed reason phrase, never the response's own", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response('', {
				status: 400,
				statusText: 'Bad Request for release-artifacts',
			}),
		);
		const outcome = await createCloudsmithOperation('packages.list')(ctx(), {
			owner: WORKSPACE,
			repo: REPO,
		}).catch((error: unknown) => error);
		expect(outcome).toBeInstanceOf(ApiError);
		expect((outcome as ApiError).statusText).toBe('Bad Request');
		expect((outcome as Error).message).toBe('Cloudsmith 400: Bad Request');
	});

	it('give the 422 ApiError when a validation location holds an object, not a TypeError', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json(
				{
					detail: [
						{
							loc: ['body', { toString: 1, valueOf: 2 }, 'name'],
							msg: 'is required',
						},
						{ loc: [{ toString: 1 }], msg: 'is invalid' },
					],
				},
				{ status: 422 },
			),
		);
		const outcome = await createCloudsmithOperation('packages.list')(ctx(), {
			owner: WORKSPACE,
			repo: REPO,
		}).catch((error: unknown) => error);
		expect(outcome).toBeInstanceOf(ApiError);
		expect((outcome as ApiError).status).toBe(422);
		expect((outcome as Error).message).toBe(
			'Cloudsmith 422: name: is required; is invalid',
		);
	});
});

describe('package.tags_updated context', () => {
	const delivery = (context: unknown) => ({
		data: {
			slug_perm: 'Pk3vT8wQ2mNs',
			name: 'checkout-assets',
			version: '1.0.0',
			format: 'raw',
			namespace: 'acme-corp',
			repository: 'packages-staging',
		},
		meta: {
			attempt_at: '2026-12-08T18:04:11.512Z',
			event_at: '2026-12-08T18:04:10.903Z',
			event_id: 'package.tags_updated',
			trigger_id: '3e1f6a2b-8c4d-4f7a-9b0e-5d2c7a1f4e8b',
			webhook_id: 'Wb7nR2kP4sQx',
		},
		context,
	});

	it.each([
		['plain lists, as in the docs', { old_tags: ['foo'], new_tags: ['bar'] }],
		[
			'tags grouped by kind',
			{
				old_tags: { info: ['foo'] },
				new_tags: { info: ['bar'], version: ['latest'] },
			},
		],
	])('accepts %s', (_shape, context) => {
		expect(
			cloudsmithTagsUpdatedPayload.safeParse(delivery(context)).success,
		).toBe(true);
	});

	it('refuses a context without the tag lists', () => {
		expect(
			cloudsmithTagsUpdatedPayload.safeParse(delivery({ old_tags: 'foo' }))
				.success,
		).toBe(false);
	});
});
