import { createCorsair } from 'corsair/core';
import { sophoscentralApiError } from './client';
import {
	createSophosCentralOperation,
	SOPHOSCENTRAL_OPERATION_IDS,
} from './endpoints';
import type { SophosCentralOperationId } from './endpoints/operation-types';
import type { SophosCentralContext } from './index';
import { sophoscentral } from './index';
import contracts from './reference-fixtures.json';

const key = 'mock-sophos-token';
const host = 'https://api-us03.central.sophos.com';
const tenantId = '57ca9a6b-885f-4e36-95ec-290548c26059';
const ctx = {
	key: JSON.stringify({ token: key, tenantId, origin: host }),
	options: {},
	db: {},
} as SophosCentralContext;

it('covers every registered operation in the reference cases', () => {
	expect(contracts.map(({ id }) => id).sort()).toEqual(
		[...SOPHOSCENTRAL_OPERATION_IDS].sort(),
	);
});

it.each(contracts)(
	'sends the documented wire request for $id and parses each example',
	async (contract) => {
		const execute = createSophosCentralOperation(
			contract.id as SophosCentralOperationId,
		) as (ctx: SophosCentralContext, args: object) => Promise<unknown>;
		for (const example of contract.examples) {
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json(example, { status: contract.status }),
				);
			expect(await execute(ctx, contract.args)).toEqual(example);
			const query = new URLSearchParams();
			for (const [name, value] of Object.entries(contract.query))
				query.set(name, String(value));
			const [url, request] = fetcher.mock.calls[0] ?? [];
			expect(String(url)).toBe(
				host + contract.path + (query.size ? `?${query}` : ''),
			);
			expect(request?.method).toBe(contract.method);
			expect(new Headers(request?.headers).get('authorization')).toBe(
				`Bearer ${key}`,
			);
			expect(new Headers(request?.headers).get('x-tenant-id')).toBe(tenantId);
			expect(
				request?.body === undefined ? null : JSON.parse(String(request.body)),
			).toEqual(contract.body);
			fetcher.mockRestore();
		}
	},
);

const endpointPage = {
	items: [
		{
			id: '4f725e46-a174-45a7-a352-49ed15840ab1',
			type: 'computer',
			hostname: 'DESKTOP-F82003',
			health: { overall: 'good' },
		},
	],
	pages: { size: 50, maxSize: 100, nextKey: 'next-page-2' },
};
const clientId = 'example-client-id';
const clientSecret = 'example-client-secret';

function mockExchange(
	fetcher: jest.SpiedFunction<typeof fetch>,
	regionalOrigin = host,
) {
	fetcher
		.mockResolvedValueOnce(
			Response.json({ access_token: key, expires_in: 3600 }),
		)
		.mockResolvedValueOnce(
			Response.json({
				id: tenantId,
				idType: 'tenant',
				apiHosts: { dataRegion: regionalOrigin },
			}),
		);
}

it('exchanges client credentials, discovers the regional host and reuses the token for the next page', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	mockExchange(fetcher);
	fetcher
		.mockResolvedValueOnce(Response.json(endpointPage))
		.mockResolvedValueOnce(Response.json({ items: [] }));
	const corsair = createCorsair({
		plugins: [sophoscentral({ clientId, clientSecret })],
	});
	const first = await corsair.sophoscentral.api.endpoints.list({
		pageSize: 50,
	});
	expect(first).toEqual(endpointPage);
	expect(
		await corsair.sophoscentral.api.endpoints.list({
			pageFromKey: endpointPage.pages.nextKey,
		}),
	).toEqual({ items: [] });
	expect(fetcher.mock.calls.map(([url]) => String(url))).toEqual([
		'https://id.sophos.com/api/v2/oauth2/token',
		'https://api.central.sophos.com/whoami/v1',
		host + '/endpoint/v1/endpoints?pageSize=50',
		host + '/endpoint/v1/endpoints?pageFromKey=next-page-2',
	]);
	expect(
		new URLSearchParams(String(fetcher.mock.calls[0]?.[1]?.body)).toString(),
	).toBe(
		'grant_type=client_credentials&client_id=example-client-id&client_secret=example-client-secret&scope=token',
	);
	expect(
		new Headers(fetcher.mock.calls[1]?.[1]?.headers).get('x-tenant-id'),
	).toBeNull();
	expect(
		new Headers(fetcher.mock.calls[2]?.[1]?.headers).get('x-tenant-id'),
	).toBe(tenantId);
});

it.each([
	'https://api-us03.central.sophos.com.example.com',
	'http://api-us03.central.sophos.com',
])(
	'rejects an untrusted regional host before using a bearer token at %s',
	async (regionalOrigin) => {
		const fetcher = jest.spyOn(globalThis, 'fetch');
		mockExchange(fetcher, regionalOrigin);
		const corsair = createCorsair({
			plugins: [sophoscentral({ clientId, clientSecret })],
		});
		await expect(corsair.sophoscentral.api.endpoints.list({})).rejects.toThrow(
			'HTTPS Sophos regional API origin',
		);
		expect(fetcher).toHaveBeenCalledTimes(2);
	},
);

it.each(['', ' '])(
	'preserves a documented error with the caller value %p',
	(value) => {
		const error = sophoscentralApiError(
			{ method: 'GET', url: '/endpoint/v1/endpoints' },
			new Response(null, { status: 403 }),
			{ error: 'forbidden', message: 'Forbidden' },
			[value],
		);
		expect(error.message).toBe('Sophos Central 403: Forbidden (forbidden)');
	},
);

it('acknowledges an accepted scan with no response body and leaves retries to the caller', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 201 }))
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'tooManyRequests', message: 'Too many requests' },
				{ status: 429 },
			),
		);
	const endpointId = endpointPage.items[0]?.id ?? '';
	expect(
		await createSophosCentralOperation('endpoints.scan')(ctx, { endpointId }),
	).toEqual({ ok: true, status: 201 });
	await expect(
		createSophosCentralOperation('endpoints.scan')(ctx, { endpointId }),
	).rejects.toMatchObject({ status: 429 });
	expect(fetcher).toHaveBeenCalledTimes(2);
	expect(fetcher.mock.calls[0]?.[1]?.body).toBe('{}');
});

it('omits personal and credential fields from device inventory', async () => {
	const device = endpointPage.items[0];
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...device,
			assignedUser: 'user@example.com',
			associatedPerson: { name: 'Example' },
			serialNumber: 'private',
			password: 'secret',
			ipv4Addresses: ['192.0.2.25'],
		}),
	);
	expect(
		await createSophosCentralOperation('endpoints.get')(ctx, {
			endpointId: device?.id ?? '',
		}),
	).toEqual(device);
});

it('rejects an empty endpoint group update before sending a request', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	await expect(
		createSophosCentralOperation('endpointGroups.update')(ctx, {
			groupId: tenantId,
		}),
	).rejects.toThrow('new endpoint group name or description');
	expect(fetcher).not.toHaveBeenCalled();
});

it('acknowledges an empty successful endpoint read', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await createSophosCentralOperation('endpoints.list')(ctx, {})).toEqual(
		{ ok: true, status: 200 },
	);
});

it('uses the selected account credentials inside the default tenant', async () => {
	const configured = sophoscentral({ clientId, clientSecret });
	const scopedKeys = {
		get_client_id: jest.fn().mockResolvedValue('selected-client'),
		get_client_secret: jest.fn().mockResolvedValue('selected-secret'),
	};
	const fetcher = jest.spyOn(globalThis, 'fetch');
	mockExchange(fetcher);
	await configured.keyBuilder?.(
		{
			authType: 'api_key',
			tenantId: 'default',
			options: configured.options,
			keys: scopedKeys,
		} as never,
		'endpoint',
	);
	const form = new URLSearchParams(String(fetcher.mock.calls[0]?.[1]?.body));
	expect(form.get('client_id')).toBe('selected-client');
	expect(form.get('client_secret')).toBe('selected-secret');
});

it('keeps short group names out of provider errors and checks page size locally', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'badRequest', message: 'Name Li already exists.' },
				{ status: 400 },
			),
		);
	await expect(
		createSophosCentralOperation('endpointGroups.create')(ctx, {
			name: 'Li',
			type: 'server',
		}),
	).rejects.toThrow('Name [REDACTED] already exists.');
	await expect(
		createSophosCentralOperation('endpointGroups.list')(ctx, { pageSize: 501 }),
	).rejects.toThrow('Invalid input');
	expect(fetcher).toHaveBeenCalledTimes(1);
});

it('uses factory credentials for an empty default key manager only', async () => {
	const plugin = sophoscentral({ clientId, clientSecret });
	const scoped = {
		authType: 'api_key',
		tenantId: 'default',
		options: plugin.options,
		keys: {
			get_client_id: jest.fn().mockResolvedValue(null),
			get_client_secret: jest.fn().mockResolvedValue(null),
		},
	};
	const send = jest.spyOn(globalThis, 'fetch');
	mockExchange(send);
	await plugin.keyBuilder?.(scoped as never, 'endpoint');
	const form = new URLSearchParams(String(send.mock.calls[0]?.[1]?.body));
	expect(form.get('client_id')).toBe(clientId);
	expect(form.get('client_secret')).toBe(clientSecret);
	await expect(
		plugin.keyBuilder?.(
			{ ...scoped, tenantId: 'another-tenant' } as never,
			'endpoint',
		),
	).rejects.toThrow();
});

it('creates a server threat protection policy with scanning exclusions in one request', async () => {
	const settings = {
		'endpoint.threat-protection.exclusions.scanning': {
			value: [
				{ type: 'path', value: 'D:\\SQLData\\' },
				{ type: 'process', value: 'C:\\Tools\\backup.exe' },
			],
		},
	};
	const created = {
		id: '7f8c6b2a-1d34-4e5f-9a7b-3c2d1e0f9a8b',
		name: 'SQL servers',
		type: 'server-threat-protection',
		enabled: true,
		priority: 1,
		settings,
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(created, { status: 201 }));
	expect(
		await createSophosCentralOperation('policies.create')(ctx, {
			name: 'SQL servers',
			type: 'server-threat-protection',
			appliesTo: { endpointGroups: ['01e4dfdc-671d-4b6e-83ff-4bc8a0ee8a04'] },
			settings,
		}),
	).toEqual(created);
	const [url, request] = fetcher.mock.calls[0] ?? [];
	expect(String(url)).toBe(`${host}/endpoint/v1/policies`);
	expect(JSON.parse(String(request?.body))).toEqual({
		name: 'SQL servers',
		type: 'server-threat-protection',
		appliesTo: { endpointGroups: ['01e4dfdc-671d-4b6e-83ff-4bc8a0ee8a04'] },
		settings,
	});
});

it('sends a settings update as the whole request body and keeps every setting key in the reply', async () => {
	const settings = {
		'endpoint.threat-protection.exclusions.scanning': {
			value: [{ type: 'path', value: 'D:\\SQLData\\' }],
		},
	};
	const reply = {
		...settings,
		'endpoint.threat-protection.malware-protection.on-access.enabled': {
			value: true,
			recommendedValue: true,
		},
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(reply));
	expect(
		await createSophosCentralOperation('policies.updateSettings')(ctx, {
			policyId: '7f8c6b2a-1d34-4e5f-9a7b-3c2d1e0f9a8b',
			settings,
		}),
	).toEqual(reply);
	const [url, request] = fetcher.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		`${host}/endpoint/v1/policies/7f8c6b2a-1d34-4e5f-9a7b-3c2d1e0f9a8b/settings`,
	);
	expect(request?.method).toBe('PATCH');
	expect(JSON.parse(String(request?.body))).toEqual(settings);
});

it('leaves the names of people who changed a policy out of the reply', async () => {
	const policy = {
		id: '7f8c6b2a-1d34-4e5f-9a7b-3c2d1e0f9a8b',
		name: 'SQL servers',
		createdBy: { id: 'admin-1', type: 'user', accountType: 'tenant' },
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...policy,
			createdBy: { ...policy.createdBy, name: 'Example Admin' },
		}),
	);
	expect(
		await createSophosCentralOperation('policies.get')(ctx, {
			policyId: policy.id,
		}),
	).toEqual(policy);
});

it('checks setting keys, group removals and empty updates before sending', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	const policyId = '7f8c6b2a-1d34-4e5f-9a7b-3c2d1e0f9a8b';
	await expect(
		createSophosCentralOperation('policies.getSetting')(ctx, {
			policyId,
			settingKey: '..',
		}),
	).rejects.toThrow('Invalid input');
	await expect(
		createSophosCentralOperation('endpointGroups.removeEndpoints')(ctx, {
			groupId: policyId,
		} as never),
	).rejects.toThrow('Invalid input');
	await expect(
		createSophosCentralOperation('endpointGroups.removeEndpoints')(ctx, {
			groupId: policyId,
			ids: [],
		}),
	).rejects.toThrow('Invalid input');
	await expect(
		createSophosCentralOperation('policies.update')(ctx, { policyId }),
	).rejects.toThrow('Set at least one field to change');
	expect(fetcher).not.toHaveBeenCalled();
});

it('returns the actions an alert allows', async () => {
	const alert = {
		id: 'f66ee5e1-9f23-5b14-8031-84fec432eaf1',
		severity: 'high',
		allowedActions: ['acknowledge', 'clearThreat'],
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(alert));
	expect(
		await createSophosCentralOperation('alerts.get')(ctx, {
			alertId: alert.id,
		}),
	).toEqual(alert);
});

it('enforces the documented bulk limits and rejects an empty settings update', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	const ids = (count: number) =>
		Array.from(
			{ length: count },
			(_, i) => `00000000-0000-4000-8000-${String(i).padStart(12, '0')}`,
		);
	await expect(
		createSophosCentralOperation('endpoints.updateIsolationMany')(ctx, {
			ids: ids(501),
			enabled: true,
		}),
	).rejects.toThrow('Invalid input');
	await expect(
		createSophosCentralOperation('endpointGroups.removeEndpoints')(ctx, {
			groupId: tenantId,
			ids: ids(51),
		}),
	).rejects.toThrow('Invalid input');
	await expect(
		createSophosCentralOperation('intrusionPreventionExclusions.create')(ctx, {
			direction: 'inbound',
			localPorts: [1433, 1434],
		}),
	).rejects.toThrow('Invalid input');
	await expect(
		createSophosCentralOperation('policies.updateSettings')(ctx, {
			policyId: tenantId,
			settings: {},
		}),
	).rejects.toThrow('Set at least one field to change');
	expect(fetcher).not.toHaveBeenCalled();
	fetcher.mockResolvedValueOnce(
		Response.json({ items: [], pages: { size: 0, maxSize: 50 } }),
	);
	await createSophosCentralOperation('endpointGroups.removeEndpoints')(ctx, {
		groupId: tenantId,
		ids: ids(50),
	});
	expect(String(fetcher.mock.calls[0]?.[0])).toContain(
		`ids=${encodeURIComponent(ids(50).join(','))}`,
	);
});

it('clears a scheduled disable time with null', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: tenantId, name: 'SQL servers' }),
		);
	await createSophosCentralOperation('policies.update')(ctx, {
		policyId: tenantId,
		disableAt: null,
	});
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual({
		disableAt: null,
	});
});

it('keeps the extra details Sophos gives for each setting property', async () => {
	const metadata = {
		version: '2026-12-01',
		schemas: {
			scanningExclusion: {
				type: 'object',
				description: 'Scanning exclusion',
				properties: {
					type: {
						type: 'string',
						description: 'Exclusion type.',
						enum: ['path', 'process'],
					},
				},
				required: ['type'],
			},
		},
		items: [],
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(metadata));
	expect(
		await createSophosCentralOperation('policies.getSettingsMetadata')(ctx, {
			policyType: 'server-threat-protection',
		}),
	).toEqual(metadata);
});

it('rejects setting values JSON would change and endpoint ID lists Sophos would misread', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	const key =
		'endpoint.threat-protection.malware-protection.scheduled-scan.interval';
	await expect(
		createSophosCentralOperation('policies.updateSettings')(ctx, {
			policyId: tenantId,
			settings: { [key]: { value: Number.NaN } },
		}),
	).rejects.toThrow('Invalid input');
	const id = '4f725e46-a174-45a7-a352-49ed15840ab1';
	for (const ids of [[id, id], [`${id},${id}`], ['not-an-id']])
		await expect(
			createSophosCentralOperation('endpointGroups.removeEndpoints')(ctx, {
				groupId: tenantId,
				ids,
			}),
		).rejects.toThrow('Invalid input');
	await expect(
		createSophosCentralOperation('endpointGroups.addEndpoints')(ctx, {
			groupId: tenantId,
			ids: [],
		}),
	).rejects.toThrow('Invalid input');
	expect(fetcher).not.toHaveBeenCalled();
	fetcher.mockResolvedValueOnce(Response.json({ value: 24, unit: 'hours' }));
	await createSophosCentralOperation('policies.updateBaseSetting')(ctx, {
		policyType: 'server-threat-protection',
		settingKey: key,
		value: 24,
		unit: 'hours',
	});
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual({
		value: 24,
		unit: 'hours',
	});
});

it('reports bulk isolation results per endpoint and never hides them behind a bare success', async () => {
	const accepted = '4f725e46-a174-45a7-a352-49ed15840ab1';
	const rejected = '5f725e46-a174-45a7-a352-49ed15840ab2';
	const reply = {
		items: [{ id: accepted, isolation: { enabled: true } }],
		errors: [
			{
				id: rejected,
				errorCode: 'notFound',
				errorMessage: 'Endpoint not found',
			},
		],
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(reply, { status: 202 }))
		.mockResolvedValueOnce(new Response(null, { status: 202 }))
		.mockResolvedValueOnce(
			Response.json({ items: 'unexpected' }, { status: 202 }),
		)
		.mockResolvedValueOnce(Response.json({}, { status: 202 }))
		.mockResolvedValueOnce(
			Response.json({ errors: reply.errors }, { status: 202 }),
		);
	const isolate = createSophosCentralOperation('endpoints.updateIsolationMany');
	const args = { ids: [accepted, rejected], enabled: true };
	expect(await isolate(ctx, args)).toEqual(reply);
	await expect(isolate(ctx, args)).rejects.toThrow('endpoints.getIsolation');
	await expect(isolate(ctx, args)).rejects.toThrow('endpoints.getIsolation');
	await expect(isolate(ctx, args)).rejects.toThrow('endpoints.getIsolation');
	expect(await isolate(ctx, args)).toEqual({ errors: reply.errors });
	expect(fetcher).toHaveBeenCalledTimes(5);
});

it('fails a single isolation change whose reply lacks the requested state', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(Response.json({ enabled: 'yes' }))
		.mockResolvedValueOnce(
			Response.json({ enabled: true, comment: 'Contain' }),
		);
	const update = createSophosCentralOperation('endpoints.updateIsolation');
	const args = { endpointId: tenantId, enabled: true };
	await expect(update(ctx, args)).rejects.toThrow('endpoints.getIsolation');
	await expect(update(ctx, args)).rejects.toThrow('endpoints.getIsolation');
	expect(await update(ctx, args)).toEqual({
		enabled: true,
		comment: 'Contain',
	});
});
