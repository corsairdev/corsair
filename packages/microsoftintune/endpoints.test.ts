import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	MICROSOFTINTUNE_API_BASE,
	makeMicrosoftIntuneRequest,
	microsoftintuneErrorMessage,
	withoutRequestData,
} from './client';
import { microsoftintuneEndpointsNested } from './endpoints/catalog';
import {
	microsoftintuneDefinitions,
	microsoftintuneOperations,
} from './endpoints/manifest';
import {
	customerMapKeys,
	getMicrosoftIntuneInputSchema,
} from './endpoints/openapi-schema';
import type {
	MicrosoftIntuneOperationInputs,
	MicrosoftIntuneOperationOutputs,
} from './endpoints/operation-types';
import { queryValue } from './endpoints/operations';
import type { MicrosoftIntuneContext } from './index';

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

const KEY = 'microsoft-test-token';

function ctx(options: Record<string, string> = {}): MicrosoftIntuneContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as MicrosoftIntuneContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: MicrosoftIntuneContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = microsoftintuneEndpointsNested;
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
		current = microsoftintuneDefinitions[current.$ref];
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
	it.each(microsoftintuneOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
			} else if (operation.response === 'text') {
				reply(200, '# profile', 'text/markdown');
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
			const base = new URL(MICROSOFTINTUNE_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties).map(([name, schema]) => [
					(schema['x-corsair-name'] as string | undefined) ?? name,
					name,
				]),
			);
			const route = operation.path.replace(/\{([^{}]+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[byWire.get(wire) ?? wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['authorization']).toBe(`Bearer ${KEY}`);
			if (operation.request === 'json' && !operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? '{}'));
				for (const [name, value] of Object.entries(args)) {
					const where = properties[name]?.['x-corsair-in'] ?? 'body';
					const wire =
						(properties[name]?.['x-corsair-name'] as string | undefined) ??
						name;
					if (where === 'body') {
						// Every body field of the example goes out as sent.
						expect([wire, body[wire]]).toEqual([wire, value]);
					} else {
						expect(body).not.toHaveProperty(name);
					}
				}
			}
			if (operation.request === 'json' && operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? 'null'));
				expect(body).toEqual(args[operation.bodyField]);
			}
			for (const [name, value] of Object.entries(args)) {
				const header = properties[name]?.['x-corsair-header'];
				if (typeof header === 'string')
					expect(calls[0]?.headers[header.toLowerCase()]).toBe(String(value));
			}
			if (operation.request === 'multipart') {
				expect(calls[0]?.body).toBeInstanceOf(FormData);
			}
			// Every query field of the example reaches the URL.
			for (const [name, value] of Object.entries(args)) {
				if (properties[name]?.['x-corsair-in'] !== 'query') continue;
				// Maps go out as name[key]=value; vendor tests check those.
				if (
					typeof value === 'object' &&
					value !== null &&
					!Array.isArray(value)
				)
					continue;
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
				const join = properties[name]?.['x-corsair-join'] as string | undefined;
				const sent = queryValue(value, join);
				expect([wire, url.searchParams.getAll(wire)]).toEqual([
					wire,
					(Array.isArray(sent) ? sent : [sent]).map(String),
				]);
			}
		},
	);
});

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// A GET whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of microsoftintuneOperations) {
			if (o.method !== 'GET') continue;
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
		if (!found) return;
		const [id, field] = found;
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it('uses the baseUrl option for a self-hosted server or proxy', async () => {
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(MICROSOFTINTUNE_API_BASE);
		expect(
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'https://proxy.example.com/' },
			}),
		).toBe('https://proxy.example.com');
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'file:///etc/passwd' } }),
		).toThrow('https URL');
		// The key goes in a header: never over plain http to another host.
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://proxy.example.com' } }),
		).toThrow('https URL');
		expect(
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://localhost:8283/' } }),
		).toBe('http://localhost:8283');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = microsoftintuneOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		if (!operation) return;
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses a JSON route that answers something other than JSON', async () => {
		const operation = microsoftintuneOperations.find(
			(o) => o.response === 'json',
		);
		if (!operation) return;
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not JSON/);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = microsoftintuneOperations.find(
			(o) =>
				o.response === 'json' &&
				!o.emptyOk &&
				resolveSchema(o.output).type === 'object',
		);
		if (!operation) return;
		reply(200, [1, 2]);
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/did not match its documented schema/);
	});
});

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = microsoftintuneOperations.find(
			(o) => o.request === 'json',
		);
		if (!operation) return;
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('MicrosoftIntune 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/things/{id}',
				path: { id: 'thing-42' },
				body: { content: 'my private memory about Ada' },
			},
			{
				url: `${MICROSOFTINTUNE_API_BASE}/things/thing-42`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad content my private memory about Ada for thing-42 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('my private memory');
		expect(text).not.toContain('thing-42');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${MICROSOFTINTUNE_API_BASE}/things/{id}`);
		expect(clean.status).toBe(422);
	});

	it('scrubs file names and map keys the caller chose', () => {
		const form = new FormData();
		form.append('note', 'quarterly plan');
		form.append(
			'file',
			new File([new Uint8Array([1])], 'alice@example.test.pdf'),
		);
		const error = new ApiError(
			{ method: 'POST', url: '/upload', formData: undefined, body: form },
			{
				url: `${MICROSOFTINTUNE_API_BASE}/upload`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					message:
						'alice@example.test.pdf rejected; key bob@example.test unknown; quarterly plan',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, MICROSOFTINTUNE_API_BASE, [
			'bob@example.test',
		]);
		expect(clean.message).not.toContain('alice@example.test');
		expect(clean.message).not.toContain('bob@example.test');
		expect(clean.message).not.toContain('quarterly plan');
	});

	it('finds the keys a caller chose inside map fields', () => {
		const schema = {
			type: 'object',
			properties: {
				name: { type: 'string' },
				metadata: { type: 'object', additionalProperties: { type: 'string' } },
			},
		};
		expect(
			customerMapKeys(schema, {
				name: 'x',
				metadata: { 'carol@example.test': 'y' },
			}),
		).toEqual(['carol@example.test']);
	});

	it('sends a single-attempt request once, even on a 429', async () => {
		reply(429, { message: 'daily limit reached' });
		const error = await makeMicrosoftIntuneRequest(
			{ key: 'k', options: {} },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('marks every single-attempt route in the manifest', async () => {
		const operation = microsoftintuneOperations.find((o) => o.singleAttempt);
		if (!operation) return;
		reply(429, { message: 'daily limit reached' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('refuses a binary body on a text route', async () => {
		const operation = microsoftintuneOperations.find(
			(o) => o.response === 'text',
		);
		if (!operation) return;
		reply(200, new Uint8Array([42]), 'application/octet-stream');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not text/);
	});

	it('reads the common error body shapes', () => {
		expect(
			microsoftintuneErrorMessage(404, 'Not Found', { message: 'gone' }),
		).toBe('MicrosoftIntune 404: gone');
		expect(microsoftintuneErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'MicrosoftIntune 400: nope',
		);
		expect(
			microsoftintuneErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('MicrosoftIntune 400: nested');
		expect(
			microsoftintuneErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('MicrosoftIntune 422: name: field required');
		expect(
			microsoftintuneErrorMessage(502, 'Bad Gateway', '<html></html>'),
		).toBe('MicrosoftIntune 502: Bad Gateway');
	});
});

describe('Microsoft Learn Intune requests', () => {
	it('follows the managed device continuation URL', async () => {
		// intune-devices-manageddevice-list, with a continuation appended to the response.
		const device = {
			'@odata.type': '#microsoft.graph.managedDevice',
			id: '705c034c-034c-705c-4c03-5c704c035c70',
			userId: 'User Id value',
			deviceName: 'Device Name value',
			managedDeviceOwnerType: 'company',
			managementState: 'retirePending',
			complianceState: 'compliant',
			managementAgent: 'mdm',
		};
		const nextLink =
			'https://graph.microsoft.com/v1.0/deviceManagement/managedDevices?$skiptoken=devices%2Bnext';
		reply(200, { value: [device], '@odata.nextLink': nextLink });
		const list = endpointFor('managedDevices.list');
		await expect(list(ctx(), {})).resolves.toEqual({
			value: [device],
			'@odata.nextLink': nextLink,
		});
		reply(200, { value: [] });
		await expect(list(ctx(), { nextLink })).resolves.toEqual({ value: [] });
		expect(calls.map(({ method, url }) => [method, url])).toEqual([
			[
				'GET',
				'https://graph.microsoft.com/v1.0/deviceManagement/managedDevices',
			],
			['GET', nextLink],
		]);
	});

	it('keeps the documented Graph error status and reason', async () => {
		reply(400, {
			error: {
				code: 'badRequest',
				message: 'Uploaded fragment overlaps with existing data.',
				innerError: {
					code: 'invalidRange',
					'request-id': 'request-id',
					date: '2019-08-09T17:57:54',
				},
			},
		});
		await expect(
			endpointFor('managedDevices.list')(ctx(), {}),
		).rejects.toMatchObject({
			name: 'ApiError',
			status: 400,
			message: expect.stringContaining(
				'Uploaded fragment overlaps with existing data.',
			),
		});
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://graph.microsoft.com/v1.0/deviceManagement/managedDevices',
		});
	});

	it('creates a detected app with the documented type discriminator and fields', async () => {
		// intune-devices-detectedapp-create
		const input = {
			'@odata.type': '#microsoft.graph.detectedApp',
			displayName: 'Display Name value',
			version: 'Version value',
			sizeInByte: 10,
			deviceCount: 11,
			publisher: 'Publisher value',
			platform: 'windows',
		};
		const output = { ...input, id: 'caf60db6-0db6-caf6-b60d-f6cab60df6ca' };
		reply(201, output);
		await expect(
			endpointFor('detectedApps.create')(ctx(), input),
		).resolves.toEqual(output);
		expect(calls[0]).toMatchObject({
			method: 'POST',
			url: 'https://graph.microsoft.com/v1.0/deviceManagement/detectedApps',
		});
		expect(JSON.parse(String(calls[0]?.body))).toEqual(input);
	});

	it('deletes a managed device without a request body', async () => {
		// intune-devices-manageddevice-delete
		reply(204, undefined);
		await expect(
			endpointFor('managedDevices.delete')(ctx(), {
				managedDeviceId: '705c034c-034c-705c-4c03-5c704c035c70',
			}),
		).resolves.toEqual({ success: true });
		expect(calls[0]).toMatchObject({
			method: 'DELETE',
			url: 'https://graph.microsoft.com/v1.0/deviceManagement/managedDevices/705c034c-034c-705c-4c03-5c704c035c70',
			body: undefined,
		});
	});

	it('sends a bearer token when reading enrollment configurations', async () => {
		// intune-onboarding-deviceenrollmentconfiguration-list
		const configuration = {
			'@odata.type': '#microsoft.graph.deviceEnrollmentConfiguration',
			id: 'df13d8b9-d8b9-df13-b9d8-13dfb9d813df',
			displayName: 'Display Name value',
			description: 'Description value',
			priority: 8,
			version: 7,
		};
		reply(200, { value: [configuration] });
		await expect(
			endpointFor('deviceEnrollmentConfigurations.list')(ctx(), {}),
		).resolves.toEqual({ value: [configuration] });
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://graph.microsoft.com/v1.0/deviceManagement/deviceEnrollmentConfigurations',
			headers: { authorization: 'Bearer microsoft-test-token' },
		});
	});
});

describe('Intune device and assignment write contracts', () => {
	it('preserves the documented macOS wipe option in the request', async () => {
		reply(204, undefined);
		await expect(
			endpointFor('managedDevices.wipe')(ctx(), {
				managedDeviceId: '705c034c-034c-705c-4c03-5c704c035c70',
				obliterationBehavior: 'doNotObliterate',
			}),
		).resolves.toEqual({ success: true });
		expect(calls[0]).toMatchObject({
			method: 'POST',
			url: 'https://graph.microsoft.com/v1.0/deviceManagement/managedDevices/705c034c-034c-705c-4c03-5c704c035c70/wipe',
		});
		expect(JSON.parse(String(calls[0]?.body))).toMatchObject({
			obliterationBehavior: 'doNotObliterate',
		});
	});

	it('requires a concrete assignment target', async () => {
		await expect(
			endpointFor('mobileApps.assign')(ctx(), {
				mobileAppId: 'app-id',
				mobileAppAssignments: [
					{ intent: 'required', target: { groupId: 'group-id' } },
				],
			}),
		).rejects.toThrow(/target/);
		expect(calls).toHaveLength(0);
	});
});

describe('Intune Graph request and response contracts', () => {
	it('sends a documented scope-tag assignment with an unprefixed discriminator', async () => {
		const assignments = [
			{
				'@odata.type': '#microsoft.graph.deviceCompliancePolicyAssignment',
				id: '92dc3fef-3fef-92dc-ef3f-dc92ef3fdc92',
				target: {
					'@odata.type': 'microsoft.graph.scopeTagGroupAssignmentTarget',
					targetType: 'user',
					entraObjectId: 'entra-object-id',
				},
			},
		] as const;
		reply(200, { value: [] });
		await expect(
			endpointFor('deviceCompliancePolicies.assign')(ctx(), {
				deviceCompliancePolicyId: 'policy-1',
				assignments,
			}),
		).resolves.toEqual({ value: [] });
		expect(calls[0]).toMatchObject({
			method: 'POST',
			url: 'https://graph.microsoft.com/v1.0/deviceManagement/deviceCompliancePolicies/policy-1/assign',
		});
		expect(JSON.parse(String(calls[0]?.body))).toEqual({ assignments });
	});

	it('parses documented assignment settings and rejects a numeric discriminator', () => {
		const input = {
			mobileAppId: 'app-1',
			mobileAppAssignments: [
				{
					intent: 'required',
					target: {
						'@odata.type': 'microsoft.graph.allLicensedUsersAssignmentTarget',
					},
					settings: {
						'@odata.type':
							'microsoft.graph.windowsUniversalAppXAppAssignmentSettings',
						useDeviceContext: true,
					},
				},
			],
		} satisfies MicrosoftIntuneOperationInputs['mobileApps.assign'];
		const schema = getMicrosoftIntuneInputSchema('mobileApps.assign');
		expect(schema.parse(input)).toEqual(input);
		expect(
			schema.safeParse({
				...input,
				mobileAppAssignments: [
					{ ...input.mobileAppAssignments[0], target: { '@odata.type': 7 } },
				],
			}).success,
		).toBe(false);
	});

	it('exposes expanded assignments on the typed app result', async () => {
		const output: MicrosoftIntuneOperationOutputs['mobileApps.get'] = {
			id: 'app-1',
			assignments: [
				{
					id: 'assignment-1',
					intent: 'required',
					target: {
						'@odata.type': 'microsoft.graph.groupAssignmentTarget',
						groupId: 'group-1',
					},
					settings: { useDeviceContext: true },
				},
			],
		};
		const groupId: string | null | undefined =
			output.assignments?.[0]?.target?.groupId;
		const deviceContext: boolean | null | undefined =
			output.assignments?.[0]?.settings?.useDeviceContext;
		expect(groupId).toBe('group-1');
		expect(deviceContext).toBe(true);
		reply(200, output);
		await expect(
			endpointFor('mobileApps.get')(ctx(), {
				mobileAppId: 'app-1',
				expand: ['assignments'],
			}),
		).resolves.toEqual(output);
	});

	it('accepts always as a wipe fallback and rejects an Autopilot creation ID', () => {
		const wipe = getMicrosoftIntuneInputSchema('managedDevices.wipe');
		expect(
			wipe.safeParse({
				managedDeviceId: 'device-1',
				obliterationBehavior: 'always',
			}).success,
		).toBe(true);
		expect(
			wipe.safeParse({
				managedDeviceId: 'device-1',
				obliterationBehavior: 'alwaysObliterate',
			}).success,
		).toBe(false);
		expect(
			getMicrosoftIntuneInputSchema(
				'windowsAutopilotDeviceIdentities.create',
			).safeParse({
				id: 'existing',
				serialNumber: 'OPS-WIN-0001',
			}).success,
		).toBe(false);
	});

	it('rejects a successful HTTP code with an unexpected action body', async () => {
		reply(200, { error: { message: 'request not forwarded' } });
		await expect(
			endpointFor('managedDevices.rebootNow')(ctx(), {
				managedDeviceId: 'device-1',
			}),
		).rejects.toThrow('returned an unexpected response body');
	});

	it('removes standalone filter literals and email addresses from Graph errors', async () => {
		reply(400, {
			error: {
				code: 'BadRequest',
				message:
					'Cannot filter on device name Alice Smith for help@example.test',
			},
		});
		await expect(
			endpointFor('managedDevices.list')(ctx(), {
				filter: "deviceName eq 'Alice Smith'",
			}),
		).rejects.toMatchObject({
			status: 400,
			body: {
				error: {
					code: 'BadRequest',
					message: 'Cannot filter on device name [REDACTED] for [REDACTED]',
				},
			},
		});
	});
});

it('redacts provider email addresses that overlap with a request value', async () => {
	reply(400, {
		message: 'Cannot use Ada.Lovelace@contoso.example for Contoso',
	});
	await expect(
		endpointFor('managedDevices.list')(ctx(), {
			filter: "deviceName eq 'Contoso'",
		}),
	).rejects.toMatchObject({
		status: 400,
		body: { message: 'Cannot use [REDACTED] for [REDACTED]' },
		message: 'MicrosoftIntune 400: Cannot use [REDACTED] for [REDACTED]',
	});
});

it('validates Windows Universal AppX device-context assignments against the intent', () => {
	const schema = getMicrosoftIntuneInputSchema('mobileApps.assign');
	const input = (intent: string, type: string, useDeviceContext: boolean) => ({
		mobileAppId: 'app-1',
		mobileAppAssignments: [
			{
				intent,
				target: {
					'@odata.type': 'microsoft.graph.allLicensedUsersAssignmentTarget',
				},
				settings: { '@odata.type': type, useDeviceContext },
			},
		],
	});
	for (const prefix of ['', '#']) {
		const type = `${prefix}microsoft.graph.windowsUniversalAppXAppAssignmentSettings`;
		expect(
			schema.safeParse(input('available', type, true)).error?.issues[0]?.path,
		).toEqual(['mobileAppAssignments', 0, 'settings', 'useDeviceContext']);
		expect(schema.safeParse(input('available', type, false)).success).toBe(
			true,
		);
		expect(schema.safeParse(input('required', type, true)).success).toBe(true);
	}
	expect(
		schema.safeParse(
			input('available', 'microsoft.graph.otherAppSettings', true),
		).success,
	).toBe(true);
});
