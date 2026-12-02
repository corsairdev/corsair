import { createVerify, generateKeyPairSync } from 'node:crypto';
import { ApiError } from 'corsair/http';
import {
	clearGoogleCloudTokenCache,
	encodeGoogleCloudPathValue,
	googlecloudErrorMessage,
	parseGoogleCloudKey,
	serviceAccountAssertion,
} from './client';
import { googlecloudEndpointsNested } from './endpoints/catalog';
import type { GoogleCloudContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string, a Blob or URL-encoded text.
	body: unknown;
};

let calls: Captured[] = [];

/** Answers each call with the next reply (the last one repeats). */
function replies(
	...list: Array<{ status: number; body?: unknown; contentType?: string }>
) {
	let n = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		calls.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers,
			body: init?.body,
		});
		const r = list[Math.min(n++, list.length - 1)] as {
			status: number;
			body?: unknown;
			contentType?: string;
		};
		const payload =
			r.body === undefined
				? null
				: typeof r.body === 'string'
					? r.body
					: JSON.stringify(r.body);
		return new Response(payload, {
			status: r.status,
			headers:
				r.body === undefined
					? {}
					: { 'content-type': r.contentType ?? 'application/json' },
		});
	});
}
const reply = (status: number, body?: unknown, contentType?: string) =>
	replies({ status, body, contentType });

const { privateKey, publicKey } = generateKeyPairSync('rsa', {
	modulusLength: 2048,
	privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
	publicKeyEncoding: { type: 'spki', format: 'pem' },
});
const SERVICE_ACCOUNT = JSON.stringify({
	type: 'service_account',
	project_id: 'demo-project',
	client_email: 'corsair@demo-project.iam.gserviceaccount.com',
	private_key: privateKey,
});

function ctx(
	key = 'ya29.test-token',
	options: { quotaProject?: string } = {},
): GoogleCloudContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key,
		options,
		keys: { get_api_key: () => Promise.resolve(key) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as GoogleCloudContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: GoogleCloudContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = googlecloudEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

const url = (n = 0) => new URL(calls[n]?.url ?? '');
const RUN = 'projects/demo-project/locations/us-central1';

beforeEach(() => {
	calls = [];
	clearGoogleCloudTokenCache();
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('auth', () => {
	it('signs an RS256 JWT for the service account', () => {
		const parsed = parseGoogleCloudKey(SERVICE_ACCOUNT);
		if (parsed.kind !== 'serviceAccount') throw new Error('not parsed');
		const jwt = serviceAccountAssertion(parsed.account, 1_800_000_000);
		const [head, claims, signature] = jwt.split('.') as [
			string,
			string,
			string,
		];
		expect(JSON.parse(Buffer.from(head, 'base64url').toString())).toEqual({
			alg: 'RS256',
			typ: 'JWT',
		});
		const body = JSON.parse(Buffer.from(claims, 'base64url').toString());
		expect(body).toMatchObject({
			iss: 'corsair@demo-project.iam.gserviceaccount.com',
			aud: 'https://oauth2.googleapis.com/token',
			iat: 1_800_000_000,
			exp: 1_800_003_600,
		});
		expect(body.scope).toContain(
			'https://www.googleapis.com/auth/cloud-platform',
		);
		const verify = createVerify('RSA-SHA256');
		verify.update(`${head}.${claims}`);
		expect(verify.verify(publicKey, Buffer.from(signature, 'base64url'))).toBe(
			true,
		);
	});

	it('trades the JWT for a token once, then reuses it', async () => {
		replies(
			{ status: 200, body: { access_token: 'ya29.minted', expires_in: 3600 } },
			{ status: 200, body: { projectId: 'demo-project' } },
		);
		await endpointFor('resourceManager.projects.get')(ctx(SERVICE_ACCOUNT), {
			name: 'projects/demo-project',
		});
		await endpointFor('resourceManager.projects.get')(ctx(SERVICE_ACCOUNT), {
			name: 'projects/demo-project',
		});
		expect(calls.map((c) => new URL(c.url).host)).toEqual([
			'oauth2.googleapis.com',
			'cloudresourcemanager.googleapis.com',
			'cloudresourcemanager.googleapis.com',
		]);
		const form = new URLSearchParams(String(calls[0]?.body));
		expect(form.get('grant_type')).toBe(
			'urn:ietf:params:oauth:grant-type:jwt-bearer',
		);
		expect(calls[1]?.headers.authorization).toBe('Bearer ya29.minted');
		expect(url(1).pathname).toBe('/v3/projects/demo-project');
	});

	it('asks to connect when Google refuses the service account', async () => {
		reply(400, {
			error: 'invalid_grant',
			error_description: 'Invalid JWT Signature.',
		});
		await expect(
			endpointFor('resourceManager.projects.get')(ctx(SERVICE_ACCOUNT), {
				name: 'projects/demo-project',
			}),
		).rejects.toMatchObject({ name: 'AuthMissingError' });
	});

	it("treats Google's token endpoint failing as an outage, not a revoked key", async () => {
		reply(503, { error: 'backend_error' });
		const error = (await endpointFor('resourceManager.projects.get')(
			ctx(SERVICE_ACCOUNT),
			{ name: 'projects/demo-project' },
		).catch((e: unknown) => e)) as Error;
		expect(error.name).not.toBe('AuthMissingError');
		expect(error.message).toContain(
			'token exchange with Google failed (HTTP 503)',
		);
	});

	it('keys the cached token by the private key and keeps OAuth text out of errors', async () => {
		const other = generateKeyPairSync('rsa', {
			modulusLength: 2048,
			privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
			publicKeyEncoding: { type: 'spki', format: 'pem' },
		});
		const rotated = JSON.stringify({
			...JSON.parse(SERVICE_ACCOUNT),
			private_key: other.privateKey,
		});
		replies(
			{ status: 200, body: { access_token: 'ya29.first', expires_in: 3600 } },
			{ status: 200, body: { projectId: 'demo-project' } },
			{
				status: 400,
				body: {
					error: 'invalid_grant',
					error_description:
						'Invalid JWT for corsair@demo-project.iam.gserviceaccount.com',
				},
			},
		);
		await endpointFor('resourceManager.projects.get')(ctx(SERVICE_ACCOUNT), {
			name: 'projects/demo-project',
		});
		const error = (await endpointFor('resourceManager.projects.get')(
			ctx(rotated),
			{
				name: 'projects/demo-project',
			},
		).catch((e: unknown) => e)) as Error;
		expect(error.name).toBe('AuthMissingError');
		expect(error.message).toContain('invalid_grant');
		expect(error.message).not.toContain('@');
	});

	it("doesn't cache a token an exchange brings back after a clear", async () => {
		let release: (() => void) | undefined;
		const gate = new Promise<void>((resolve) => {
			release = resolve;
		});
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
			const target = String(input);
			if (target.includes('oauth2')) {
				await gate;
				return Response.json({ access_token: 'ya29.stale', expires_in: 3600 });
			}
			return Response.json({ projectId: 'demo-project' });
		});
		const pending = endpointFor('resourceManager.projects.get')(
			ctx(SERVICE_ACCOUNT),
			{
				name: 'projects/demo-project',
			},
		);
		await new Promise((resolve) => setTimeout(resolve, 10));
		clearGoogleCloudTokenCache();
		release?.();
		await pending;
		await endpointFor('resourceManager.projects.get')(ctx(SERVICE_ACCOUNT), {
			name: 'projects/demo-project',
		});
		const exchanges = (
			globalThis.fetch as unknown as jest.Mock
		).mock.calls.filter(([target]) => String(target).includes('oauth2'));
		expect(exchanges).toHaveLength(2);
	});

	it('refuses a JSON key without client_email or private_key', () => {
		expect(() => parseGoogleCloudKey('{"type":"service_account"}')).toThrow(
			/client_email and private_key/,
		);
		expect(parseGoogleCloudKey('ya29.x')).toEqual({
			kind: 'token',
			token: 'ya29.x',
		});
	});
});

describe('requests', () => {
	it('keeps the slashes of a full resource name, segment by segment', async () => {
		reply(200, { name: `${RUN}/services/api` });
		await endpointFor('run.locations.services.get')(ctx(), {
			name: `${RUN}/services/api v2`,
		});
		expect(url().origin).toBe('https://run.googleapis.com');
		expect(url().pathname).toBe(
			'/v2/projects/demo-project/locations/us-central1/services/api%20v2',
		);
		expect(calls[0]?.headers.authorization).toBe('Bearer ya29.test-token');
		await expect(
			endpointFor('run.locations.services.get')(ctx(), {
				name: `${RUN}/../../other`,
			}),
		).rejects.toThrow('Invalid Google Cloud path value');
	});

	it('sends the body fields as JSON to a custom verb route', async () => {
		reply(200, { messageIds: ['1'] });
		const out = await endpointFor('pubsub.topics.publish')(ctx(), {
			topic: 'projects/demo-project/topics/orders',
			messages: [{ data: Buffer.from('hi').toString('base64') }],
		});
		expect(calls[0]?.method).toBe('POST');
		expect(url().origin + url().pathname).toBe(
			'https://pubsub.googleapis.com/v1/projects/demo-project/topics/orders:publish',
		);
		expect(JSON.parse(String(calls[0]?.body))).toEqual({
			messages: [{ data: 'aGk=' }],
		});
		expect(out).toEqual({ messageIds: ['1'] });
	});

	it('sends repeated query parameters and a `project` path value', async () => {
		reply(200, { items: [] });
		await endpointFor('compute.instances.list')(ctx(), {
			project: 'demo-project',
			zone: 'us-central1-a',
			maxResults: 5,
		});
		expect(url().origin + url().pathname).toBe(
			'https://compute.googleapis.com/compute/v1/projects/demo-project/zones/us-central1-a/instances',
		);
		expect(url().searchParams.get('maxResults')).toBe('5');
		jest.restoreAllMocks();
		calls = [];
		reply(200, { services: [] });
		await endpointFor('serviceUsage.services.batchGet')(ctx(), {
			parent: 'projects/demo-project',
			names: [
				'projects/demo-project/services/pubsub.googleapis.com',
				'projects/demo-project/services/run.googleapis.com',
			],
		});
		expect(url().searchParams.getAll('names')).toHaveLength(2);
	});

	it('sends x-goog-user-project when a quota project is set', async () => {
		reply(200, { budgets: [] });
		await endpointFor('budgets.billingAccounts.budgets.list')(
			ctx('ya29.test-token', { quotaProject: 'demo-project' }),
			{ parent: 'billingAccounts/000000-000000-000000' },
		);
		expect(calls[0]?.headers['x-goog-user-project']).toBe('demo-project');
		jest.restoreAllMocks();
		calls = [];
		reply(200, { budgets: [] });
		await endpointFor('budgets.billingAccounts.budgets.list')(ctx(), {
			parent: 'billingAccounts/000000-000000-000000',
		});
		expect(calls[0]?.headers['x-goog-user-project']).toBeUndefined();
	});

	it('uploads an object to the upload path, and downloads it as a file', async () => {
		reply(200, { name: 'a/b.txt', bucket: 'demo-bucket' });
		await endpointFor('storage.objects.insert')(ctx(), {
			bucket: 'demo-bucket',
			name: 'a/b.txt',
			file: {
				base64: Buffer.from('hi').toString('base64'),
				contentType: 'text/plain',
			},
		});
		expect(url().origin + url().pathname).toBe(
			'https://storage.googleapis.com/upload/storage/v1/b/demo-bucket/o',
		);
		expect(url().searchParams.get('uploadType')).toBe('media');
		expect(url().searchParams.get('name')).toBe('a/b.txt');
		expect(await (calls[0]?.body as Blob).text()).toBe('hi');
		jest.restoreAllMocks();
		calls = [];
		replies(
			{ status: 200, body: { size: '2', generation: '1733150000000000' } },
			{ status: 200, body: 'hi', contentType: 'text/plain' },
		);
		const file = (await endpointFor('storage.objects.download')(ctx(), {
			bucket: 'demo-bucket',
			object: 'a/b.txt',
		})) as { filename: string; byteLength: number };
		// The size and generation first, then that generation's bytes.
		expect(url(0).pathname).toBe('/storage/v1/b/demo-bucket/o/a%2Fb.txt');
		expect(url(0).searchParams.get('alt')).toBeNull();
		expect(url(0).searchParams.get('fields')).toBe('size,generation');
		expect(url(1).pathname).toBe('/storage/v1/b/demo-bucket/o/a%2Fb.txt');
		expect(url(1).searchParams.get('alt')).toBe('media');
		expect(url(1).searchParams.get('generation')).toBe('1733150000000000');
		expect(file).toMatchObject({ filename: 'b.txt', byteLength: 2 });
	});

	it('refuses a download over the limit before fetching any bytes', async () => {
		reply(200, { size: String(5 * 1024 ** 4), generation: '1' });
		await expect(
			endpointFor('storage.objects.download')(ctx(), {
				bucket: 'demo-bucket',
				object: 'backups/huge.tar',
			}),
		).rejects.toThrow(/larger than the 100 MB download limit/);
		expect(calls).toHaveLength(1);
	});

	it('sends metadata and bytes together as one multipart upload', async () => {
		reply(200, { name: 'a/b.txt', bucket: 'demo-bucket' });
		await endpointFor('storage.objects.insert')(ctx(), {
			bucket: 'demo-bucket',
			name: 'a/b.txt',
			contentType: 'text/plain',
			metadata: { owner: 'ops' },
			file: { base64: Buffer.from('hi').toString('base64') },
		});
		expect(url().searchParams.get('uploadType')).toBe('multipart');
		const type = calls[0]?.headers['content-type'] ?? '';
		expect(type).toMatch(/^multipart\/related; boundary=corsair-[0-9a-f]+$/);
		const boundary = type.split('boundary=')[1];
		const sent = await (calls[0]?.body as Blob).text();
		expect(sent).toBe(
			`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n` +
				JSON.stringify({
					contentType: 'text/plain',
					metadata: { owner: 'ops' },
				}) +
				`\r\n--${boundary}\r\nContent-Type: application/octet-stream\r\n\r\nhi\r\n--${boundary}--`,
		);
		jest.restoreAllMocks();
		calls = [];
		// A generic artifact needs its package, version and filename with the bytes.
		reply(200, { name: `${RUN}/operations/op-1` });
		await endpointFor(
			'artifactRegistry.locations.repositories.genericArtifacts.upload',
		)(ctx(), {
			parent: `${RUN}/repositories/files`,
			packageId: 'cli',
			versionId: '1.2.0',
			filename: 'cli.tar.gz',
			file: { base64: Buffer.from('tar').toString('base64') },
		});
		expect(url().origin + url().pathname).toBe(
			`https://artifactregistry.googleapis.com/upload/v1/${RUN}/repositories/files/genericArtifacts:create`,
		);
		expect(url().searchParams.get('uploadType')).toBe('multipart');
		expect(await (calls[0]?.body as Blob).text()).toContain(
			'{"packageId":"cli","versionId":"1.2.0","filename":"cli.tar.gz"}',
		);
	});

	it('needs the bytes on an upload route', async () => {
		await expect(
			endpointFor('storage.objects.insert')(ctx(), {
				bucket: 'demo-bucket',
				name: 'a/b.txt',
			}),
		).rejects.toThrow(/Invalid input .*file/);
		expect(calls).toHaveLength(0);
	});

	it('puts both names of a billing account move in the path (a GET)', async () => {
		reply(200, { name: 'billingAccounts/000000-000000-000000' });
		await endpointFor('billing.organizations.billingAccounts.move')(ctx(), {
			destinationParent: 'organizations/123456789012',
			name: 'billingAccounts/000000-000000-000000',
		});
		expect(calls[0]?.method).toBe('GET');
		expect(url().pathname).toBe(
			'/v1/organizations/123456789012/billingAccounts/000000-000000-000000:move',
		);
	});

	it('answers an Empty response with success', async () => {
		reply(200, {});
		await expect(
			endpointFor('pubsub.topics.delete')(ctx(), {
				topic: 'projects/demo-project/topics/orders',
			}),
		).resolves.toEqual({ success: true });
		expect(calls[0]?.method).toBe('DELETE');
		jest.restoreAllMocks();
		calls = [];
		reply(204);
		await expect(
			endpointFor('storage.buckets.delete')(ctx(), { bucket: 'demo-bucket' }),
		).resolves.toEqual({ success: true });
	});

	it('refuses an Empty route answering with a body', async () => {
		reply(200, { unexpected: true });
		await expect(
			endpointFor('pubsub.topics.delete')(ctx(), {
				topic: 'projects/demo-project/topics/orders',
			}),
		).rejects.toThrow(/a body where none is documented/);
	});

	it('asks to connect when there is no key', async () => {
		await expect(
			endpointFor('resourceManager.projects.get')(ctx(''), {
				name: 'projects/demo-project',
			}),
		).rejects.toMatchObject({ name: 'AuthMissingError' });
	});
});

describe('errors', () => {
	it("keeps the status and Google's message, without the values sent", async () => {
		reply(404, {
			error: {
				code: 404,
				message:
					'Resource not found (resource=projects/demo-project/topics/secret-person-topic).',
				status: 'NOT_FOUND',
			},
		});
		const error = (await endpointFor('pubsub.topics.get')(ctx(), {
			topic: 'projects/demo-project/topics/secret-person-topic',
		}).catch((e: unknown) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(404);
		expect(error.message).toContain('Google Cloud 404: Resource not found');
		expect(error.url).toBe('https://pubsub.googleapis.com/v1/{topic}');
		expect(JSON.stringify(error)).not.toContain('secret-person-topic');
		expect(JSON.stringify(error)).not.toContain('ya29.test-token');
	});

	it('scrubs the minted bearer token and keys that are not field names', async () => {
		replies(
			{
				status: 200,
				body: { access_token: 'ya29.minted-secret', expires_in: 3600 },
			},
			{
				status: 400,
				body: {
					error: {
						message: 'Bad token ya29.minted-secret',
						errors: { 'ada@example.com': 'is not allowed' },
					},
				},
			},
		);
		const error = (await endpointFor('resourceManager.projects.get')(
			ctx(SERVICE_ACCOUNT),
			{ name: 'projects/demo-project' },
		).catch((e: unknown) => e)) as Error;
		expect(error.message).not.toContain('ya29.minted-secret');
		expect(error.message).not.toContain('ada@example.com');
		expect(error.message).toContain('is not allowed');
		expect(JSON.stringify((error as { body?: unknown }).body)).not.toContain(
			'ada@example.com',
		);
	});

	it('keeps email addresses out, the caller named by Cloud Storage included', async () => {
		reply(403, {
			error: {
				code: 403,
				message:
					'pranay@example.com does not have storage.objects.get access to the Google Cloud Storage object.',
				errors: [
					{
						message: 'pranay@example.com does not have access',
						reason: 'forbidden',
					},
				],
			},
		});
		const error = (await endpointFor('storage.objects.get')(ctx(), {
			bucket: 'demo-bucket',
			object: 'a.txt',
		}).catch((e: unknown) => e)) as ApiError;
		expect(error.status).toBe(403);
		expect(error.message).toContain('does not have storage.objects.get access');
		expect(JSON.stringify(error)).not.toContain('pranay@example.com');
		expect(JSON.stringify(error.body)).not.toContain('pranay@example.com');
	});

	it('scrubs a value sent deep inside a log entry', async () => {
		let payload: Record<string, unknown> = { card: 'secret-at-depth-12' };
		for (let i = 0; i < 10; i++) payload = { nested: payload };
		reply(400, {
			error: { code: 400, message: 'Bad value secret-at-depth-12 in entry.' },
		});
		const error = (await endpointFor('logging.entries.write')(ctx(), {
			logName: 'projects/demo-project/logs/app',
			resource: { type: 'global' },
			entries: [{ jsonPayload: payload }],
		}).catch((e: unknown) => e)) as Error;
		expect(error.message).toContain('Bad value [REDACTED] in entry.');
		expect(JSON.stringify(error)).not.toContain('secret-at-depth-12');
	});

	it('keeps the failed entry indexes of a partial log write', async () => {
		reply(400, {
			error: {
				code: 400,
				message: 'Log entry with index 1 is invalid.',
				details: [
					{
						'@type':
							'type.googleapis.com/google.logging.v2.WriteLogEntriesPartialErrors',
						logEntryErrors: { '1': { code: 3, message: 'bad severity' } },
					},
				],
			},
		});
		const error = (await endpointFor('logging.entries.write')(ctx(), {
			logName: 'projects/demo-project/logs/app',
			resource: { type: 'global' },
			partialSuccess: true,
			entries: [{ textPayload: 'ok' }, { textPayload: 'bad' }],
		}).catch((e: unknown) => e)) as ApiError;
		const body = error.body as {
			error: { details: Array<{ logEntryErrors: Record<string, unknown> }> };
		};
		expect(Object.keys(body.error.details[0]?.logEntryErrors ?? {})).toEqual([
			'1',
		]);
	});

	it("keeps the envelope's keys when a sent value matches one", async () => {
		reply(400, { error: { code: 400, message: 'Invalid prefix.' } });
		const error = (await endpointFor('storage.objects.list')(ctx(), {
			bucket: 'b',
			prefix: 'error',
		}).catch((e: unknown) => e)) as Error;
		expect(error.message).toContain('Invalid prefix.');
	});

	it('writes messages from Google, Cloud Storage and plain bodies', () => {
		expect(
			googlecloudErrorMessage(400, 'Bad Request', {
				error: { code: 400, message: 'Invalid resource name' },
			}),
		).toBe('Google Cloud 400: Invalid resource name');
		expect(
			googlecloudErrorMessage(401, 'Unauthorized', {
				error: 'Permission denied',
			}),
		).toBe('Google Cloud 401: Permission denied');
		expect(googlecloudErrorMessage(502, 'Bad Gateway', '<html>x</html>')).toBe(
			'Google Cloud 502: Bad Gateway',
		);
	});

	it('encodes path values and refuses dot segments', () => {
		expect(
			encodeGoogleCloudPathValue(
				'projects/p/serviceAccounts/sa@p.iam.gserviceaccount.com',
				true,
			),
		).toBe('projects/p/serviceAccounts/sa@p.iam.gserviceaccount.com');
		expect(encodeGoogleCloudPathValue('a/b')).toBe('a%2Fb');
		expect(() => encodeGoogleCloudPathValue('a/../b', true)).toThrow();
	});
});
