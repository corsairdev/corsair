// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { drata } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};

const multipart = new Set<string>([
	'agentReviews.uploadDocuments',
	'controls.create',
	'deviceDocuments.uploadDocumentForDevice',
	'evidenceLibrary.create',
	'evidenceLibrary.update',
	'evidence.uploadArtifactFile',
	'policies.create',
	'policies.createVersion',
	'policies.replacePolicyVersionFile',
	'riskDocuments.upload',
	'userDocuments.upload',
	'vendorDocuments.upload',
	'vendorSecurityReviews.sendSecurityQuestionnaire',
	'vendorSecurityReviews.sendSecurityQuestionnaireForSecurityReview',
]);
const binaryDownloads = new Set<string>([]);
const binaryUploads = new Set<string>([]);
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = drata({
	key,
	region: 'us',
	clientId: '',
	scope: '',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).drata.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(
		status === 204 || data === null ? null : JSON.stringify(data),
		{ status },
	);
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(
			binaryDownloads.has(c.id)
				? new Response('test', {
						headers: { 'Content-Type': 'application/octet-stream' },
					})
				: reply(c.response, c.status),
		);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://public-api.drata.com/public/v2' + c.path,
		);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (name === 'body' || value == null || pathNames.has(name)) continue;
			for (const item of Array.isArray(value) ? value : [value])
				expected.append(
					name,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
		}
		expected.sort();
		url.searchParams.sort();
		expect([...url.searchParams]).toEqual([...expected]);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const supportsJson = new Set<string>([
			'controls.create',
			'deviceDocuments.uploadDocumentForDevice',
			'evidenceLibrary.create',
			'evidenceLibrary.update',
			'policies.create',
			'policies.createVersion',
			'policies.replacePolicyVersionFile',
			'userDocuments.upload',
		]);
		const requestBody = c.args.body as Record<string, unknown> | undefined;
		if (
			multipart.has(c.id) &&
			(!supportsJson.has(c.id) ||
				requestBody?.file ||
				requestBody?.externalEvidence ||
				requestBody?.files)
		) {
			const form = init?.body;
			if (!(form instanceof FormData))
				throw new Error('Missing multipart body');
			const expected = c.args.body as Record<string, unknown>;
			for (const [name, input] of Object.entries(expected)) {
				if (name === 'customFields') {
					expect(form.get(name)).toBe(JSON.stringify(input));
					continue;
				}
				const values = form.getAll(name);
				const items = Array.isArray(input) ? input : [input];
				expect(values).toHaveLength(items.length);
				for (const [idx, v] of values.entries()) {
					const item = items[idx];
					if (typeof v === 'string')
						expect(v).toBe(
							typeof item === 'object' ? JSON.stringify(item) : String(item),
						);
					else if (item && typeof item === 'object' && 'base64' in item)
						expect(Buffer.from(await v.arrayBuffer()).toString('base64')).toBe(
							item.base64,
						);
					else
						expect({
							fileName: v.name,
							contentType: v.type,
							contentBase64: Buffer.from(await v.arrayBuffer()).toString(
								'base64',
							),
						}).toEqual(item);
				}
			}
		} else if (binaryUploads.has(c.id)) {
			expect(Buffer.isBuffer(init?.body)).toBe(true);
			expect(String(init?.body)).toBe('test');
		} else
			expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
				c.args.body,
			);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(
			new Response(binaryDownloads.has(c.id) ? '' : 'invalid JSON'),
		);
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'workspaces.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(JSON.parse(await resolve(scope))).toMatchObject({ key });
	expect(
		JSON.parse(
			await resolve(scope, {
				get_api_key: async () => saved,
				get_region: async () => null,
				get_client_id: async () => null,
				get_scope: async () => null,
			}),
		),
	).toEqual({ key: saved, region: 'us', clientId: '', scope: '' });
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and does not replay the request',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive') ?? cases[0]!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);

it('rejects empty success bodies and malformed input before a second request', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	await expect(call(c.id, { ...c.args, unexpected: true })).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects invalid path segments before sending credentials', async () => {
	const c = cases.find((c) => routes[c.id].path.includes('{'))!;
	const name = routes[c.id].path.match(/\{(\w+)\}/)![1]!;
	for (const value of ['..', '.', 'a/b', 'a\\b', 'a\u007f', ''])
		await expect(call(c.id, { ...c.args, [name]: value })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('checks the saved connection with the same read as the live suite', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ data: [], pagination: { cursor: 'example' } }),
	);
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'drata');
		const { drata: account } = createCorsair({
			plugins: [drata()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_region('us');
		await account.keys.set_client_id('');
		await account.keys.set_scope('');
		const result = await account.api.workspaces.list({ size: 1 });
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

it('exchanges client credentials only at the regional issuer and reuses a valid grant', async () => {
	const account = createCorsair({
		plugins: [
			drata({
				key,
				region: 'https://app.eu.drata.com/settings',
				clientId: 'test',
				scope: 'read:workspace',
			}),
		],
	}).drata;
	const token = randomBytes(16).toString('hex');
	mock.mockResolvedValueOnce(
		Response.json({ access_token: token, expires_in: 3600 }),
	);
	for (let i = 0; i < 2; i++) {
		mock.mockResolvedValueOnce(
			Response.json({ data: [], pagination: { cursor: null } }),
		);
		await account.api.workspaces.list({});
	}
	expect(mock).toHaveBeenCalledTimes(3);
	expect(mock.mock.calls[0]![0]).toBe(
		'https://drata-prod.eu.auth0.com/oauth/token',
	);
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		client_id: 'test',
		client_secret: key,
		audience: 'https://public-api.eu.drata.com',
		grant_type: 'client_credentials',
		scope: 'read:workspace',
	});
	expect(
		new Headers(mock.mock.calls[1]![1]?.headers).get('Authorization'),
	).toBe('Bearer ' + token);
});

it('sends indexed personnel filters using bracketed keys', async () => {
	const c = cases.find((x) => x.id === 'personnel.searchAcrossWorkspaces')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(c.id, {
		...c.args,
		customFields: [{ customFieldId: 42, value: 'Engineering' }],
	});
	const q = new URL(String(mock.mock.calls[0]![0])).searchParams;
	expect(q.get('customFields[0][customFieldId]')).toBe('42');
	expect(q.get('customFields[0][value]')).toBe('Engineering');
});

it('accepts a no-change control response', async () => {
	const c = cases.find((c) => c.id === 'controls.performAction')!;
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await call(c.id, c.args)).toBeNull();
});
it.each([
	'controls.create',
	'controls.modify',
	'controls.performAction',
] as const)('accepts numeric topic ids for %s', async (id) => {
	const c = cases.find((c) => c.id === id)!;
	mock.mockResolvedValueOnce(
		Response.json({ ...(c.response as object), topics: [1, 2] }),
	);
	expect(await call(id, c.args)).toMatchObject({ topics: [1, 2] });
});
it('rejects a missing control on a regular 200', async () => {
	const c = cases.find((c) => c.id === 'controls.performAction')!;
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
});
it.each([
	'accessReview.updateApplication',
	'accessReview.updatePeriodApplication',
	'assets.update',
	'controls.performAction',
	'frameworks.updateRequirement',
	'observations.update',
	'policies.modify',
	'securityReviewNotes.updateNote',
	'tasks.update',
	'monitors.update',
	'vendorCriteria.update',
	'gitlabConnections.update',
] as const)('returns null on an empty 204 for %s', async (id) => {
	const c = cases.find((c) => c.id === id)!;
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await call(c.id, c.args)).toBeNull();
});
it('requires approval for publication, notifications, live vendor creation and agent runs', () => {
	for (const id of [
		'policies.createVersion',
		'policies.modify',
		'procurementConnectionMappings.updateVendorMapping',
		'inherentRisk.classifyInherentRisk',
		'agentReviews.confirmCriteria',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it('keeps multipart custom fields together and uses JSON to clear evidence fields', async () => {
	const c = cases.find((c) => c.id === 'policies.create')!;
	const customFields = [{ id: 8, value: 12 }];
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(c.id, {
		...c.args,
		body: {
			...(c.args.body as object),
			file: {
				base64: 'dGVzdA==',
				filename: 'policy.pdf',
				contentType: 'application/pdf',
			},
			customFields,
		},
	});
	const form = mock.mock.calls[0]?.[1]?.body;
	if (!(form instanceof FormData)) throw new Error('Expected multipart policy');
	expect(form.getAll('customFields')).toEqual([JSON.stringify(customFields)]);
	const body = {
		controlIds: [],
		description: null,
		url: null,
		ticketUrl: null,
		renewalDate: null,
		renewalScheduleType: null,
		implementationGuidance: null,
	};
	mock.mockResolvedValueOnce(
		Response.json(
			cases.find((v) => v.id === 'evidenceLibrary.update')!.response,
		),
	);
	await api.evidenceLibrary.update({
		workspaceId: 1,
		evidenceLibraryId: 2,
		body,
	});
	expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body))).toEqual(body);
});
it('accepts the device explanations and category labels in the Drata reference', () => {
	const fields = {
		antivirusExplanation: 'No matching app was found',
		encryptionExplanation: 'No encryption provided',
		autoUpdateExplanation: 'No compliances found',
		firewallExplanation: 'No compliances found',
	};
	const c = cases.find((c) => c.id === 'devices.get')!;
	expect(
		endpointSchemas['devices.get'].output.parse({
			...(c.response as object),
			...fields,
		}),
	).toMatchObject(fields);
});

it('requires full date-times on both boundaries of a review window', () => {
	const c = cases.find((c) => c.id === 'accessReview.conductReview')!;
	for (const key of ['startingDate', 'endingDate']) {
		expect(
			endpointSchemas['accessReview.conductReview'].input.safeParse({
				body: { ...(c.args.body as object), [key]: '2026-01-01' },
			}).success,
		).toBe(false);
	}
});

it('rejects clears that multipart evidence cannot express before starting an upload', async () => {
	const file = {
		base64: 'dGVzdA==',
		filename: 'evidence.txt',
		contentType: 'text/plain',
	};
	const id = 'evidenceLibrary.update';
	const args = { workspaceId: 1, evidenceLibraryId: 2 };
	for (const field of [
		'description',
		'implementationGuidance',
		'url',
		'ticketUrl',
		'renewalDate',
		'renewalScheduleType',
	]) {
		await expect(
			call(id, { ...args, body: { file, [field]: null } }),
		).rejects.toThrow();
	}
	await expect(
		call(id, { ...args, body: { file, controlIds: [] } }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(
		Response.json(cases.find((v) => v.id === id)!.response),
	);
	await call(id, { ...args, body: { file } });
	expect(mock.mock.calls[0]?.[1]?.body).toBeInstanceOf(FormData);
});

it('requires approval for artifact and recipe replacement', () => {
	for (const k of [
		'evidence.update',
		'monitors.updateCustomMonitoringTestRecipe',
	] as const)
		expect(endpointMeta[k].riskLevel).toBe('destructive');
});
// Successful list shapes follow https://developers.drata.com/openapi/reference/v2/overview/
it('distinguishes a documented empty result from a missing list', () => {
	const allowed = new Set<string>([]);
	for (const id of [
		'accessReview.listApplications',
		'accessReview.listApplicationUsers',
		'accessReview.listPeriods',
		'accessReview.listPeriodApplicationUsers',
		'assessments.list',
		'auditRequests.listControls',
		'auditRequestDcfSuggestions.listDcfSuggestions',
		'auditRequests.list',
		'auditRequests.listEvidence',
		'audits.list',
		'audits.listPersonnel',
		'audits.listRequestOwners',
		'assets.list',
		'complianceCheckExclusions.list',
		'controlNotes.list',
		'controlTickets.list',
		'controlOwners.list',
		'controls.list',
		'customFieldDefinitions.list',
		'deviceDocuments.list',
		'devices.list',
		'devices.listForPerson',
		'devices.listApps',
		'events.list',
		'evidenceLibrary.list',
		'evidence.list',
		'frameworks.list',
		'frameworks.listRequirements',
		'frameworks.listRequirementControls',
		'groups.list',
		'infrastructureUserIdentities.list',
		'infrastructureUserIdentities.listActions',
		'versionControlUserIdentities.list',
		'versionControlUserIdentities.listActions',
		'observations.list',
		'personnel.list',
		'personnel.searchAcrossWorkspaces',
		'personnel.search',
		'policies.list',
		'policies.listVersions',
		'policies.listActions',
		'policyLanguages.listSettings',
		'policyLanguages.listVersions',
		'policyLanguages.listPolicyVersionLanguages',
		'riskDocuments.list',
		'riskLibrary.list',
		'riskNotes.list',
		'riskTickets.list',
		'securityReviewNotes.listNotes',
		'riskRegister.list',
		'riskManagement.listRisks',
		'riskManagement.searchRisks',
		'riskManagement.searchRisksAcrossRegisters',
		'riskManagement.listRiskCategories',
		'roles.list',
		'roles.listUsers',
		'tasks.list',
		'upcomingTasks.list',
		'userDocuments.list',
		'users.list',
		'monitoringTestTickets.list',
		'monitors.list',
		'monitors.listExclusions',
		'monitors.listCodebaseExclusions',
		'monitors.listTestFailures',
		'monitors.listTestPasses',
		'vendorCriteriaCreations.list',
		'vendorDocuments.list',
		'vendorQuestionnaireTemplates.list',
		'vendorQuestionnaireTemplates.listQuestions',
		'vendorQuestionnaires.list',
		'vendorQuestionnaires.listQuestions',
		'vendorRiskLevels.list',
		'vendorSecurityReviews.list',
		'vendorSecurityReviews.listAcrossVendors',
		'vendorSecurityReviews.listSecurityQuestionnaires',
		'vendorSecurityReviews.listSecurityReviewActions',
		'vendorTypes.list',
		'vendorCriteria.list',
		'vendors.list',
		'vendors.search',
		'discoveredVendors.list',
		'vendorCatalog.search',
		'scopedPersonnelGroups.list',
		'workspaces.list',
		'customConnections.list',
		'customDataRecords.list',
		'customDataRecords.listSessions',
		'customHrisUserIdentities.list',
		'devices.listForConnection',
		'evidence.listArtifacts',
		'ticketingConnections.list',
		'awsConnections.list',
		'azureConnections.list',
		'gcpConnections.list',
		'gitlabConnections.list',
	] as const) {
		const result = endpointSchemas[id].output.safeParse({});
		expect({ id, accepted: result.success }).toEqual({
			id,
			accepted: allowed.has(id),
		});
	}
});
it('warns after a dropped connection on a write but not a read', async () => {
	for (const id of ['policies.createVersion', 'workspaces.list'] as const) {
		const c = cases.find((v) => v.id === id)!;
		mock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(String(error)).toContain('connection failed');
		expect(String(error).includes('Check the outcome before retrying.')).toBe(
			id === 'policies.createVersion',
		);
	}
});
it('accepts documented explanation text, nullable evidence fields and numeric account IDs', () => {
	for (const id of [
		'devices.createForCustomConnection',
		'evidenceLibrary.create',
		'evidenceLibrary.update',
		'vendorDocuments.upload',
		'vendors.create',
		'vendors.update',
	] as const) {
		const c = cases.find((c) => c.id === id)!;
		const fields =
			id === 'devices.createForCustomConnection'
				? {
						antivirusExplanation: 'Disabled',
						screenLockExplanation: 'ScreenLock delay is immediate',
					}
				: id.startsWith('vendors.')
					? { accountId: 36 }
					: id === 'vendorDocuments.upload'
						? { securityReviewId: null }
						: {
								controlIds: null,
								description: null,
								implementationGuidance: null,
								renewalDate: null,
								ticketUrl: null,
							};
		const body = {
			...(c.args.body as object),
			...fields,
			...(id.startsWith('evidenceLibrary.') ? { file: undefined } : {}),
		};
		expect(endpointSchemas[id].input.parse({ ...c.args, body })).toMatchObject({
			body: fields,
		});
	}
});
it('drops nested access credentials without changing numeric values', async () => {
	const c = cases.find((c) => c.id === 'accessReview.listApplications')!;
	const wire = {
		...(c.response as object),
		more: { count: 123, api_key: key },
	};
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(await call(c.id, c.args)).toMatchObject({ more: { count: 123 } });
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it.each([200, 201, 202, 204])(
	'accepts empty HTTP %i for a documented no-content operation',
	async (status) => {
		const c = cases.find((x) => x.id === 'customConnections.delete')!;
		mock.mockResolvedValueOnce(new Response(null, { status }));
		expect(await call(c.id, c.args)).toBeNull();
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({
		plugins: [drata({ key: invalid, region: 'us', clientId: '', scope: '' })],
	}).drata;
	const error = await client.api.workspaces
		.list({ size: 1 })
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('preserves customer map keys and content but strips credential fields', async () => {
	const c = cases.find((x) => x.id === 'workspaces.list')!;
	const metadata = { password: 'label', api_key: 'column', token: 'name' };
	const payload = {
		...(c.response as object),
		metadata,
		details: {
			api_key: key,
			body: 'content',
			has_password: true,
			headers: { count: 1 },
		},
	};
	mock.mockResolvedValueOnce(Response.json(payload));
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({
		metadata,
		details: { body: 'content', has_password: true, headers: { count: 1 } },
	});
	expect(JSON.stringify(result)).not.toContain(key);
});
it('coalesces cold grants and refreshes a rejected token just once', async () => {
	const instance = createCorsair({
		plugins: [drata({ key, clientId: 'cold' })],
	}).drata;
	const get = () => instance.api.workspaces.list({});
	const grant = () =>
		Response.json({
			access_token: randomBytes(24).toString('hex'),
			expires_in: 3600,
		});
	const ok = () => Response.json({ data: [], pagination: { cursor: null } });
	mock
		.mockResolvedValueOnce(grant())
		.mockResolvedValueOnce(ok())
		.mockResolvedValueOnce(ok());
	await Promise.all([get(), get()]);
	expect(mock).toHaveBeenCalledTimes(3);
	mock
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(grant())
		.mockResolvedValueOnce(ok());
	await get();
	expect(mock).toHaveBeenCalledTimes(6);
	mock
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(grant())
		.mockResolvedValueOnce(new Response(null, { status: 401 }));
	await expect(get()).rejects.toMatchObject({ status: 401 });
	expect(mock).toHaveBeenCalledTimes(9);
});
it('returns only the fixed provider code and status on a rejected request', async () => {
	const c = cases.find((v) => v.id === 'workspaces.list')!;
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'invalid_request', message: 'private ' + key },
			{ status: 400 },
		),
	);
	const failure = await call(c.id, c.args).catch((error: unknown) => error);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('invalid_request');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('Check the outcome');
});
it('names invalid fields without echoing their contents', async () => {
	const c = cases.find((c) => c.id === 'accessReview.getApplication')!;
	const error = await call(c.id, {
		...c.args,
		['applicationId']: [false, { private: key }],
	}).catch((value: unknown) => value);
	expect(String(error)).toContain('applicationId');
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
