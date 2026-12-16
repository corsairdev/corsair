import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import {
	RINGCENTRAL_API_BASE,
	RINGCENTRAL_MEDIA_BASE,
	RINGCENTRAL_MEDIA_OPERATIONS,
	ringcentralErrorMessage,
	withoutRequestData,
} from './client';
import { ringcentralEndpointsNested } from './endpoints/catalog';
import {
	ringcentralDefinitions,
	ringcentralOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { RingCentralContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string, a FormData or a Blob.
	body: unknown;
};

let calls: Captured[] = [];

function reply(
	status: number,
	// `unknown` because each case answers its own JSON body.
	body: unknown,
	contentType = 'application/json',
) {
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
		const payload =
			body instanceof Uint8Array
				? body
				: body === undefined
					? null
					: typeof body === 'string' && contentType !== 'application/json'
						? body
						: JSON.stringify(body);
		return new Response(payload, {
			status,
			headers: body === undefined ? {} : { 'content-type': contentType },
		});
	});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'rc_test_access_token_7Hq2';

function ctx(options: Record<string, string> = {}): RingCentralContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as RingCentralContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: RingCentralContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = ringcentralEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

// `unknown` because the schema is raw JSON Schema from the manifest.
function resolveSchema(schema: unknown): Record<string, unknown> {
	let current = schema as Record<string, unknown> | undefined;
	for (let i = 0; i < 10 && typeof current?.$ref === 'string'; i++) {
		current = ringcentralDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(ringcentralOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
			} else if (operation.response === 'empty') {
				reply(204, undefined);
			} else {
				reply(
					200,
					output.type === 'array'
						? []
						: output.type === 'string'
							? 'ok'
							: output.type === 'integer' || output.type === 'number'
								? 1
								: output.type === 'boolean'
									? true
									: {},
				);
			}
			const args = docs.apiExamples[id]?.args ?? {};
			const result = await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			if (operation.response === 'empty') {
				expect(result).toEqual({ success: true });
			}
			const url = new URL(String(calls[0]?.url));
			// The `x-media-api` downloads and media links go to the media host.
			const base = new URL(
				RINGCENTRAL_MEDIA_OPERATIONS.has(id) || id === 'media.download'
					? RINGCENTRAL_MEDIA_BASE
					: RINGCENTRAL_API_BASE,
			);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const route =
				id === 'media.download'
					? new URL(String(args.url)).pathname
					: operation.path.replace(/\{(\w+)\}/g, (_, name: string) =>
							encodeURIComponent(String(args[name])),
						);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['authorization']).toBe(`Bearer ${KEY}`);
			const where = (name: string) =>
				properties[name]?.['x-corsair-in'] ?? 'body';
			const isFile = (name: string) => {
				const schema = properties[name] ?? {};
				const items = schema.items as Record<string, unknown> | undefined;
				return schema.format === 'binary' || items?.format === 'binary';
			};
			// Every body field of the example goes out as sent: the JSON body, or
			// an upload's request.json part (files are their own parts).
			// A field with `x-corsair-wire` goes out under that name.
			const bodyArgs = Object.fromEntries(
				Object.entries(args)
					.filter(([name]) => where(name) === 'body' && !isFile(name))
					.map(([name, value]) => [
						String(properties[name]?.['x-corsair-wire'] ?? name),
						value,
					]),
			);
			if (operation.request === 'json') {
				expect(JSON.parse(String(calls[0]?.body ?? '{}'))).toEqual(bodyArgs);
			}
			if (operation.request === 'multipart') {
				const form = calls[0]?.body as FormData;
				expect(form).toBeInstanceOf(FormData);
				const json = form.get('request.json');
				expect(
					json instanceof Blob ? JSON.parse(await json.text()) : {},
				).toEqual(bodyArgs);
			}
			for (const [name, value] of Object.entries(args)) {
				// Every query field of the example reaches the URL.
				if (where(name) === 'query') {
					const join = properties[name]?.['x-corsair-join'] as
						| string
						| undefined;
					const sent = queryValue(value, join);
					expect([name, url.searchParams.getAll(name)]).toEqual([
						name,
						(Array.isArray(sent) ? sent : [sent]).map(String),
					]);
				}
				// A header field goes out as its documented header.
				if (where(name) === 'header') {
					const header = String(properties[name]?.['x-corsair-header'] ?? name);
					expect(calls[0]?.headers[header.toLowerCase()]).toBe(String(value));
				}
			}
		},
	);
});

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// An operation whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of ringcentralOperations) {
			const free = Object.entries(
				(o.input.properties ?? {}) as Record<
					string,
					// `unknown` because property schemas are raw JSON Schema documents.
					Record<string, unknown>
				>,
			).find(
				([, schema]) =>
					schema['x-corsair-in'] === 'path' &&
					schema.type === 'string' &&
					!schema.pattern &&
					!schema.format &&
					!schema.enum,
			);
			if (free) {
				found = [o.id, free[0]];
				break;
			}
		}
		assert.ok(found);
		const [id, field] = found;
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = ringcentralOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		assert.ok(operation);
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});

	it("keeps zod's reason for a bad field, never the value", async () => {
		const error = (await endpointFor('sms.send')(ctx(), {
			accountId: '~',
			extensionId: '~',
			from: { phoneNumber: '+16505550100' },
			to: [{ phoneNumber: '+14155550123' }],
			text: 4155550199,
		}).catch((e: unknown) => e)) as Error;
		expect(error.message).toBe(
			'Invalid input for ringcentral sms.send: text: Invalid input: expected string, received number',
		);
		expect(error.message).not.toContain('4155550199');
	});

	it('fails closed when a call was not mocked (no request reaches RingCentral)', async () => {
		await expect(
			endpointFor('sms.send')(ctx(), {
				accountId: '~',
				extensionId: '~',
				from: { phoneNumber: '+16505550100' },
				to: [{ phoneNumber: '+14155550123' }],
				text: 'Your appointment is confirmed for 3 PM.',
			}),
		).rejects.toThrow(/unmocked fetch/);
	});
});

describe('responses', () => {
	it('refuses a JSON read that answers something other than JSON', async () => {
		const operation = ringcentralOperations.find(
			(o) => o.method === 'GET' && o.response === 'json' && o.emptyOk,
		);
		assert.ok(operation);
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not JSON/);
	});

	it('refuses an object read that answers a list', async () => {
		const operation = ringcentralOperations.find(
			(o) =>
				o.method === 'GET' &&
				o.response === 'json' &&
				!o.emptyOk &&
				resolveSchema(o.output).type === 'object',
		);
		assert.ok(operation);
		reply(200, [1, 2]);
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/did not match its documented schema/);
	});

	describe('a landed write is never thrown (Y90, Y110)', () => {
		const run = (id: string) =>
			endpointFor(id)(ctx(), docs.apiExamples[id]?.args ?? {});
		const landed = (id: string, why: string) =>
			`RingCentral answered ${id} with a 2xx, so the change took effect, but ${why}. Don't send it again; read the record to see its state.`;

		it('says an HTML page landed, without the page', async () => {
			reply(200, '<html>proxy</html>', 'text/html');
			await expect(run('sms.send')).resolves.toEqual({
				landed: true,
				note: landed(
					'sms.send',
					'its answer was an HTML page (a proxy or login page)',
				),
			});
		});

		it('returns data of another shape inside the wrapper', async () => {
			reply(200, [1, 2]);
			await expect(run('sms.send')).resolves.toEqual({
				landed: true,
				note: landed(
					'sms.send',
					'its answer did not match the documented response',
				),
				answer: [1, 2],
			});
		});

		it('returns a body on a route documented without one, JSON or text', async () => {
			reply(200, { note: 'deleted' });
			await expect(run('answeringRules.delete')).resolves.toEqual({
				landed: true,
				note: landed(
					'answeringRules.delete',
					'it answered with a body where none is documented',
				),
				answer: { note: 'deleted' },
			});
			reply(200, 'deleted', 'text/plain');
			await expect(run('answeringRules.delete')).resolves.toEqual({
				landed: true,
				note: landed('answeringRules.delete', 'its answer was not JSON'),
				answer: 'deleted',
			});
		});

		it('returns text from a write that may answer without a body', async () => {
			reply(200, 'updated', 'text/plain');
			await expect(run('messages.patch')).resolves.toEqual({
				landed: true,
				note: landed('messages.patch', 'its answer was not JSON'),
				answer: 'updated',
			});
		});
	});
});

// Error bodies are RingCentral's, word for word: the "Errors" guide
// (developers.ringcentral.com/guide/basics/errors: the body structure and the
// code tables, with the guide's `${...}` placeholders filled in) and the spec's
// EDI-* examples for Social Messaging (`components.examples`).
describe('errors', () => {
	it('keeps the errorCode, message and details of a documented error (EDI-031) and drops the request data', async () => {
		reply(400, {
			errors: [
				{
					errorCode: 'EDI-031',
					message: 'Invalid value',
					details:
						'Value of type Array cannot be written to a field of type Hash',
				},
			],
		});
		const error = await endpointFor('socialContents.create')(ctx(), {
			inReplyToContentId: '541014e17aa58d8ccf000093',
			body: 'This is a sample content body for a content with contextData',
			contextData: { additionalContextData1: 'context data 1' },
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe(
			'RingCentral 400: EDI-031 Invalid value: Value of type Array cannot be written to a field of type Hash',
		);
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
		expect(JSON.stringify(api.request)).not.toContain('context data 1');
	});

	it('keeps a documented value RingCentral quotes back (CMN-406), not free text', async () => {
		// "Duplicate value for parameter ${parameterName}: ${parameterValue} found in request"
		// (Errors guide). `SMS` is one of messageType's documented values, not user data.
		reply(400, {
			errorCode: 'CMN-406',
			message:
				'Duplicate value for parameter messageType: SMS found in request',
			errors: [
				{
					errorCode: 'CMN-406',
					message:
						'Duplicate value for parameter messageType: SMS found in request',
					parameterName: 'messageType',
				},
			],
		});
		const error = (await endpointFor('messages.list')(ctx(), {
			accountId: '~',
			extensionId: '~',
			messageType: ['SMS', 'SMS'],
		}).catch((e: unknown) => e)) as ApiError;
		expect(error.message).toBe(
			'RingCentral 400: CMN-406 Duplicate value for parameter messageType: SMS found in request',
		);
	});

	it('names the missing resource of a 404 (EDI-029) without the id sent', async () => {
		reply(404, {
			errors: [{ errorCode: 'EDI-029', message: 'Resource not found' }],
		});
		const error = (await endpointFor('socialContents.get')(ctx(), {
			contentId: '541014e17aa58d8ccf000023',
		}).catch((e: unknown) => e)) as ApiError;
		expect(error.message).toBe('RingCentral 404: EDI-029 Resource not found');
		expect(error.url).toBe(
			`${RINGCENTRAL_API_BASE}/cx/social-messaging/v1/contents/{contentId}`,
		);
		expect(JSON.stringify(error)).not.toContain('541014e17aa58d8ccf000023');
	});

	it('scrubs a recipient number RingCentral quotes back (MSG-240)', async () => {
		const message =
			"Specified recipient [+442071838750] isn't an US phone number";
		reply(403, {
			errorCode: 'MSG-240',
			message,
			errors: [{ errorCode: 'MSG-240', message, parameterName: 'to' }],
		});
		const error = (await endpointFor('sms.send')(ctx(), {
			accountId: '~',
			extensionId: '~',
			from: { phoneNumber: '+16505550100' },
			to: [{ phoneNumber: '+442071838750' }],
			text: 'Your table for four is booked for 7 PM.',
		}).catch((e: unknown) => e)) as ApiError;
		expect(error.status).toBe(403);
		expect(error.message).toMatch(
			/^RingCentral 403: MSG-240 Specified recipient \[/,
		);
		expect(error.message).toContain("isn't an US phone number");
		expect(JSON.stringify(error.body)).not.toContain('442071838750');
		expect(error.message).not.toContain('442071838750');
	});

	it("scrubs an upload's request.json values RingCentral quotes back (CMN-406 on fax.send)", async () => {
		reply(400, {
			errorCode: 'CMN-406',
			message:
				'Duplicate value for parameter to: +16505550199 found in request',
		});
		const error = (await endpointFor('fax.send')(ctx(), {
			accountId: '~',
			extensionId: '~',
			to: [{ phoneNumber: '+16505550199' }, { phoneNumber: '+16505550199' }],
			coverPageText: 'Signed lease for unit 4B',
			attachment: {
				base64: 'JVBERi0xLjQK',
				filename: 'lease-unit-4b.pdf',
				contentType: 'application/pdf',
			},
		}).catch((e: unknown) => e)) as ApiError;
		expect(error.message).toMatch(
			/^RingCentral 400: CMN-406 Duplicate value for parameter to: .+ found in request$/,
		);
		expect(error.message).not.toContain('16505550199');
		expect(JSON.stringify(error)).not.toContain('Signed lease');
		expect(JSON.stringify(error)).not.toContain('lease-unit-4b.pdf');
	});

	it('keeps parameter names: only values are scrubbed (CMN-101)', async () => {
		reply(400, {
			errorCode: 'CMN-101',
			message: 'Parameter [faxResolution] value is invalid.',
			errors: [
				{
					errorCode: 'CMN-101',
					message: 'Parameter [faxResolution] value is invalid.',
					parameterName: 'faxResolution',
				},
			],
		});
		const error = (await endpointFor('fax.send')(ctx(), {
			accountId: '~',
			extensionId: '~',
			to: [{ phoneNumber: '+16505550199' }],
			faxResolution: 'High',
			attachment: { base64: 'JVBERi0xLjQK', filename: 'lease.pdf' },
		}).catch((e: unknown) => e)) as ApiError;
		expect(error.message).toBe(
			'RingCentral 400: CMN-101 Parameter [faxResolution] value is invalid.',
		);
	});

	it('scrubs path values and the key, and scans a long body quickly', () => {
		const error = new ApiError(
			{
				method: 'GET',
				url: '/restapi/v1.0/account/{accountId}/extension/{extensionId}',
				path: { accountId: '~', extensionId: '256440016' },
			},
			{
				url: `${RINGCENTRAL_API_BASE}/restapi/v1.0/account/~/extension/256440016`,
				ok: false,
				status: 404,
				statusText: 'Not Found',
				body: {
					errorCode: 'CMN-102',
					message: `Resource for parameter [extensionId] is not found`,
					errors: [
						{
							errorCode: 'CMN-102',
							message: 'Resource for parameter [extensionId] is not found',
							parameterName: 'extensionId',
							parameterValue: '256440016',
						},
					],
					trace: `${KEY} ${'a'.repeat(40_000)}`,
				},
			},
			'Not Found',
		);
		const started = Date.now();
		const clean = withoutRequestData(error, KEY);
		expect(Date.now() - started).toBeLessThan(500);
		const text = JSON.stringify(clean);
		expect(text).not.toContain('256440016');
		expect(text).not.toContain(KEY);
		expect(clean.message).toBe(
			'RingCentral 404: CMN-102 Resource for parameter [extensionId] is not found',
		);
		expect(clean.url).toBe(
			`${RINGCENTRAL_API_BASE}/restapi/v1.0/account/{accountId}/extension/{extensionId}`,
		);
	});

	it("reads RingCentral's error shapes", () => {
		// The "Errors" guide's body structure: several errors in one body.
		expect(
			ringcentralErrorMessage(400, 'Bad Request', {
				errors: [
					{
						errorCode: 'ABC-123',
						message: 'Error message',
						parameterName: 'extensionId',
					},
					{ errorCode: 'XYZ-321', message: 'Second error message' },
				],
			}),
		).toBe(
			'RingCentral 400: ABC-123 Error message (parameter: extensionId); XYZ-321 Second error message',
		);
		// OAuth token errors (RFC 6749 fields, as the guide says).
		expect(
			ringcentralErrorMessage(400, 'Bad Request', {
				error: 'invalid_grant',
				errors: [
					{
						errorCode: 'OAU-140',
						message: 'Invalid resource owner credentials.',
					},
				],
				error_description: 'Invalid resource owner credentials.',
			}),
		).toBe(
			'RingCentral 400: OAU-140 Invalid resource owner credentials. (invalid_grant)',
		);
		// A 429 from the rate-limit table.
		expect(
			ringcentralErrorMessage(429, 'Too Many Requests', {
				errorCode: 'CMN-301',
				message: 'Request rate exceeded',
				errors: [{ errorCode: 'CMN-301', message: 'Request rate exceeded' }],
			}),
		).toBe('RingCentral 429: CMN-301 Request rate exceeded');
		// A gateway's HTML page is not a reason.
		expect(ringcentralErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'RingCentral 502: Bad Gateway',
		);
	});
});

describe('media.download', () => {
	const RECORDING =
		'https://media.ringcentral.com/rcvideo/v1/recordings/8a4f3c2e-5b1d-4e7a-9c6f-2d8e1b7a3f90';
	const ARCHIVE =
		'https://media.ringcentral.com/restapi/v1.0/account/37439510/message-store-report/400142200008/archive/1?contentDisposition=Attachment&part=a&part=b';
	const download = (url: unknown) =>
		endpointFor('media.download')(ctx(), { url });

	it('fetches a media-host link with the access token and returns the file', async () => {
		reply(200, new Uint8Array([0, 0, 0, 24, 102, 116, 121, 112]), 'video/mp4');
		const file = (await download(RECORDING)) as Record<string, unknown>;
		expect(calls).toHaveLength(1);
		expect(calls[0]?.url).toBe(RECORDING);
		expect(calls[0]?.method).toBe('GET');
		expect(calls[0]?.headers['authorization']).toBe(`Bearer ${KEY}`);
		expect(file).toMatchObject({
			contentType: 'video/mp4',
			byteLength: 8,
			filename: 'ringcentral-media-download.mp4',
		});
	});

	it("keeps the link's query string, repeated names included", async () => {
		reply(200, new Uint8Array([80, 75, 3, 4]), 'application/zip');
		await download(ARCHIVE);
		const url = new URL(String(calls[0]?.url));
		expect(url.pathname).toBe(
			'/restapi/v1.0/account/37439510/message-store-report/400142200008/archive/1',
		);
		expect(url.searchParams.get('contentDisposition')).toBe('Attachment');
		expect(url.searchParams.getAll('part')).toEqual(['a', 'b']);
	});

	it.each([
		['the API host', 'https://platform.ringcentral.com/restapi/v1.0/account/~'],
		['plain http', 'http://media.ringcentral.com/rcvideo/v1/recordings/1'],
		[
			'a lookalike host',
			'https://media.ringcentral.com.evil.example/rcvideo/v1/recordings/1',
		],
		[
			'user info',
			'https://user:pass@media.ringcentral.com/rcvideo/v1/recordings/1',
		],
		[
			'another port',
			'https://media.ringcentral.com:8443/rcvideo/v1/recordings/1',
		],
		[
			'a pre-signed storage link',
			'https://glip-vault-1.s3.amazonaws.com/file.pdf?X-Amz-Signature=abc',
		],
		['not a link', 'recordings/1'],
	])('refuses %s without sending the token anywhere', async (_, url) => {
		await expect(download(url)).rejects.toThrow(
			/^Invalid input for ringcentral media\.download: url: /,
		);
		expect(calls).toHaveLength(0);
	});

	it('never repeats the link it refused (it can name a recording)', async () => {
		const error = await download(
			'https://media.ringcentral.com.evil.example/rcvideo/v1/recordings/8a4f3c2e',
		).catch((caught: unknown) => caught);
		expect(String((error as Error).message)).not.toContain('8a4f3c2e');
	});

	it('refuses an HTML page in place of the file (a login or proxy page)', async () => {
		reply(200, '<!DOCTYPE html><html><body>Sign in</body></html>', 'text/html');
		await expect(download(RECORDING)).rejects.toThrow(
			'RingCentral media.download answered without a file',
		);
	});

	it("keeps RingCentral's reason when the link is forbidden or gone (403, 404)", async () => {
		reply(403, {
			errorCode: 'CMN-408',
			message:
				'In order to call this API endpoint, user needs to have [ReadMeetings] permission',
			errors: [
				{
					errorCode: 'CMN-408',
					message:
						'In order to call this API endpoint, user needs to have [ReadMeetings] permission',
				},
			],
		});
		await expect(download(RECORDING)).rejects.toThrow(
			'RingCentral 403: CMN-408 In order to call this API endpoint, user needs to have [ReadMeetings] permission',
		);
		calls = [];
		reply(404, {
			errorCode: 'CMN-102',
			message: 'Resource for parameter [recordingId] is not found',
		});
		const gone = await download(RECORDING).catch((caught: unknown) => caught);
		expect(gone).toBeInstanceOf(ApiError);
		expect((gone as ApiError).message).toBe(
			'RingCentral 404: CMN-102 Resource for parameter [recordingId] is not found',
		);
		expect(JSON.stringify(gone)).not.toContain('8a4f3c2e');
		expect((gone as ApiError).url).toBe(`${RINGCENTRAL_MEDIA_BASE}/[REDACTED]`);
	});
});
