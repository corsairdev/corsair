import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { teamviewerApiError } from './client';
import {
	createTeamViewerOperation,
	TEAMVIEWER_OPERATION_IDS,
} from './endpoints';
import { TeamViewerManifestSchema } from './endpoints/manifest';
import type { TeamViewerOperationId } from './endpoints/operation-types';
import type { TeamViewerContext } from './index';
import { teamviewer } from './index';
import manifest from './teamviewer-manifest.json';

const token = 'mock-teamviewer-script-token';
const ctx = { key: token, options: {}, db: {} } as TeamViewerContext;
const id = '00000000-0000-0000-0000-000000000000';
const group = { id, name: 'TV_test' };
const device = {
	id,
	name: 'Test device',
	teamviewerId: 123456789,
	isOnline: true,
};
const definition = {
	fieldKeyId: id,
	fieldKey: 'Asset Tag',
	description: 'Asset inventory label',
	fieldType: 'Text',
};
const userGroup = { id: 12345678, name: 'TV_test' };
const page = <T>(resource: T) => ({
	resources: [resource],
	nextPaginationToken: 'next+cursor',
});
const checks = [
	['account.ping', 'GET', '/ping', {}, undefined, 200, { token_valid: true }],
	[
		'company.get',
		'GET',
		'/company',
		{},
		undefined,
		200,
		{ companyId: 12345678, companyName: 'TV_test' },
	],
	[
		'managedGroups.list',
		'GET',
		'/managed/groups',
		{},
		undefined,
		200,
		page(group),
	],
	[
		'managedGroups.listCompany',
		'GET',
		'/managed/groups/company',
		{},
		undefined,
		200,
		page(group),
	],
	[
		'managedGroups.create',
		'POST',
		'/managed/groups',
		{ name: 'TV_test' },
		{ name: 'TV_test' },
		201,
		group,
	],
	[
		'managedGroups.get',
		'GET',
		`/managed/groups/${id}`,
		{ id },
		undefined,
		200,
		group,
	],
	[
		'managedGroups.rename',
		'PUT',
		`/managed/groups/${id}`,
		{ id, name: 'TV_test' },
		{ name: 'TV_test' },
		200,
		group,
	],
	[
		'managedGroups.delete',
		'DELETE',
		`/managed/groups/${id}`,
		{ id },
		undefined,
		204,
		undefined,
	],
	[
		'managedGroups.listDevices',
		'GET',
		`/managed/groups/${id}/devices`,
		{ id },
		undefined,
		200,
		page(device),
	],
	[
		'managedGroups.listPendingDevices',
		'GET',
		`/managed/groups/${id}/pending-devices`,
		{ id },
		undefined,
		200,
		page(device),
	],
	[
		'managedDevices.list',
		'GET',
		'/managed/devices',
		{},
		undefined,
		200,
		page(device),
	],
	[
		'managedDevices.listCompany',
		'GET',
		'/managed/devices/company',
		{},
		undefined,
		200,
		page(device),
	],
	[
		'managedDevices.get',
		'GET',
		`/managed/devices/${id}`,
		{ id },
		undefined,
		200,
		device,
	],
	[
		'managedDevices.listGroups',
		'GET',
		`/managed/devices/${id}/groups`,
		{ id },
		undefined,
		200,
		page(group),
	],
	[
		'managedDevices.updateDescription',
		'PUT',
		`/managed/devices/${id}/description`,
		{ id, deviceDescription: 'TV_test' },
		{ deviceDescription: 'TV_test' },
		204,
		undefined,
	],
	[
		'customFieldDefinitions.list',
		'GET',
		'/device-custom-fields',
		{},
		undefined,
		200,
		page(definition),
	],
	[
		'customFieldDefinitions.create',
		'POST',
		'/device-custom-fields',
		{ fieldKey: 'Asset Tag', description: 'Asset inventory label' },
		{ fieldKey: 'Asset Tag', description: 'Asset inventory label' },
		200,
		definition,
	],
	[
		'customFieldDefinitions.update',
		'PUT',
		`/device-custom-fields/${id}`,
		{ id, fieldKey: 'Asset Tag' },
		{ fieldKey: 'Asset Tag' },
		200,
		definition,
	],
	[
		'customFieldDefinitions.delete',
		'DELETE',
		`/device-custom-fields/${id}`,
		{ id },
		undefined,
		204,
		undefined,
	],
	[
		'contactGroups.list',
		'GET',
		'/groups?name=TV_test',
		{ name: 'TV_test' },
		undefined,
		200,
		{ groups: [{ id: 'g12345678', name: 'TV_test' }] },
	],
	[
		'contactGroups.get',
		'GET',
		'/groups/g12345678',
		{ id: 'g12345678' },
		undefined,
		200,
		{ id: 'g12345678', name: 'TV_test' },
	],
	[
		'userGroups.list',
		'GET',
		'/usergroups',
		{},
		undefined,
		200,
		page(userGroup),
	],
	[
		'userGroups.get',
		'GET',
		'/usergroups/12345678',
		{ groupId: 12345678 },
		undefined,
		200,
		userGroup,
	],
	[
		'inventory.getSoftware',
		'GET',
		'/monitoring/devices/123456789/software',
		{ deviceId: 123456789 },
		undefined,
		200,
		{
			teamviewer_id: 123456789,
			items: [{ name: 'TeamViewer', version: '15.0', type: 0 }],
		},
	],
	[
		'inventory.getHardware',
		'GET',
		'/monitoring/devices/123456789/hardware',
		{ deviceId: 123456789 },
		undefined,
		200,
		{
			teamviewer_id: 123456789,
			items: [{ name: 'Apple M5', manufacturer: 'Apple' }],
		},
	],
] satisfies [
	TeamViewerOperationId,
	string,
	string,
	Record<string, unknown>,
	unknown,
	number,
	unknown,
][];

it('covers every registered API operation', () => {
	expect(checks.map(([id]) => id).sort()).toEqual(
		[...TEAMVIEWER_OPERATION_IDS].sort(),
	);
});

it.each(checks)(
	'%s sends the documented wire request',
	async (operation, method, path, args, requestBody, status, responseBody) => {
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				responseBody === undefined
					? new Response(null, { status })
					: Response.json(responseBody, { status }),
			);
		const execute = createTeamViewerOperation(operation) as (
			ctx: TeamViewerContext,
			args: object,
		) => Promise<unknown>;
		expect(await execute(ctx, args)).toEqual(
			responseBody ?? { ok: true, status },
		);
		expect(send).toHaveBeenCalledTimes(1);
		const [url, request] = send.mock.calls[0] ?? [];
		expect(String(url)).toBe(`https://webapi.teamviewer.com/api/v1${path}`);
		expect(request?.method).toBe(method);
		expect(
			request?.body === undefined
				? undefined
				: JSON.parse(String(request.body)),
		).toEqual(requestBody);
		expect(new Headers(request?.headers).get('Authorization')).toBe(
			`Bearer ${token}`,
		);
	},
);

it('follows a managed-group cursor verbatim on the wire', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(page(group)))
		.mockResolvedValueOnce(
			Response.json({ resources: [], nextPaginationToken: null }),
		);
	const list = createTeamViewerOperation('managedGroups.list');
	const first = await list(ctx, {});
	expect(first).toEqual(page(group));
	if (!('nextPaginationToken' in first) || !first.nextPaginationToken)
		throw new Error('Missing page cursor');
	expect(
		await list(ctx, { paginationToken: first.nextPaginationToken }),
	).toEqual({ resources: [], nextPaginationToken: null });
	expect(send.mock.calls.map(([url]) => String(url))).toEqual([
		'https://webapi.teamviewer.com/api/v1/managed/groups',
		'https://webapi.teamviewer.com/api/v1/managed/groups?paginationToken=next%2Bcursor',
	]);
});

it('uses the script token through the normal Corsair API', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ token_valid: true }));
	const corsair = createCorsair({ plugins: [teamviewer({ key: token })] });
	expect(await corsair.teamviewer.api.account.ping({})).toEqual({
		token_valid: true,
	});
	expect(
		new Headers(send.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe(`Bearer ${token}`);
});

it.each(['', ' '])(
	'preserves an error reason when caller text is %p',
	async (value) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					error: 'invalid_request',
					error_description: 'The requested field is invalid.',
					error_code: 1,
				},
				{ status: 400 },
			),
		);
		const error = await createTeamViewerOperation(
			'managedDevices.updateDescription',
		)(ctx, { id, deviceDescription: value }).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe(
			'TeamViewer 400: The requested field is invalid. (1)',
		);
		expect(
			teamviewerApiError(
				{ method: 'GET', url: '/api/v1/ping' },
				new Response(null, { status: 400 }),
				{ error: 'invalid_request', error_description: 'Missing input.' },
				[value],
			).message,
		).toBe('TeamViewer 400: Missing input. (invalid_request)');
	},
);

it('retains the provider code and redacts credential and contact echoes', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: 'invalid_request',
				error_code: 1,
				error_description:
					'Name Private group rejected for admin@private.invalid with mock-teamviewer-script-token.',
			},
			{ status: 400 },
		),
	);
	await expect(
		createTeamViewerOperation('managedGroups.create')(ctx, {
			name: 'Private group',
		}),
	).rejects.toThrow(
		'Name [REDACTED] rejected for [REDACTED] with [REDACTED]. (1)',
	);
});

it('refuses group policy writes on the rename route before fetching', async () => {
	const send = jest.spyOn(globalThis, 'fetch');
	await expect(
		createTeamViewerOperation('managedGroups.rename')(ctx, {
			id,
			name: 'TV_test',
			policy: {},
		} as never),
	).rejects.toThrow('Accepted fields: id, name');
	expect(send).not.toHaveBeenCalled();
});

it('strips credentials from a successful inventory response', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			...device,
			accountPassword: 'private',
			remoteSessionUrl: 'private',
		}),
	);
	expect(
		await createTeamViewerOperation('managedDevices.get')(ctx, { id }),
	).toEqual(device);
});

it('returns success on an empty read and a successful write with an invalid body', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(
			new Response('<html>private</html>', { status: 201 }),
		);
	expect(await createTeamViewerOperation('account.ping')(ctx, {})).toEqual({
		ok: true,
		status: 200,
	});
	expect(
		await createTeamViewerOperation('managedGroups.create')(ctx, {
			name: 'TV_test',
		}),
	).toEqual({ ok: true, status: 201 });
});

it('bounds a rate-limited retry without losing the Retry-After value', async () => {
	const send = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{ error: 'rate_limit' },
			{
				status: 429,
				headers: { 'Retry-After': '61' },
			},
		),
	);
	await expect(
		createTeamViewerOperation('account.ping')(ctx, {}),
	).rejects.toMatchObject({ status: 429, retryAfter: 61000 });
	expect(send).toHaveBeenCalledTimes(1);
});

it('keeps exact TeamViewer identifiers across the response and next path request', async () => {
	const exact = '9007199254740993';
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(
				'{"resources":[{"id":9007199254740993,"name":"Managed user group"}]}',
			),
		)
		.mockResolvedValueOnce(
			new Response('{"id":9007199254740993,"name":"Managed user group"}'),
		);
	expect(await createTeamViewerOperation('userGroups.list')(ctx, {})).toEqual({
		resources: [{ id: exact, name: 'Managed user group' }],
	});
	expect(
		await createTeamViewerOperation('userGroups.get')(ctx, { groupId: exact }),
	).toEqual({ id: exact, name: 'Managed user group' });
	expect(String(fetcher.mock.calls[1]?.[0])).toContain('/' + exact);
});

it('preserves the vendor reason when the caller text contains an unpaired surrogate', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'invalid_request', error_description: 'Invalid description.' },
				{ status: 400 },
			),
		);
	await expect(
		createTeamViewerOperation('managedDevices.updateDescription')(ctx, {
			id,
			deviceDescription: 'AB\ud800',
		}),
	).rejects.toThrow('Invalid description.');
});

it('refreshes a rejected OAuth write credential without resending the write', async () => {
	const refresh = jest.fn().mockResolvedValue('replacement-token');
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'invalid_token', error_description: 'The token is invalid.' },
				{ status: 401 },
			),
		);
	const authContext = { ...ctx, _refreshAuth: refresh };
	await expect(
		createTeamViewerOperation('managedDevices.updateDescription')(authContext, {
			id,
			deviceDescription: 'TV_test',
		}),
	).rejects.toMatchObject({ status: 401 });
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(fetcher).toHaveBeenCalledTimes(1);
});

it('validates the manifest used by the endpoint registry', () => {
	expect(TeamViewerManifestSchema.parse(manifest).operations).toHaveLength(25);
});

it('removes caller-supplied group search names from TeamViewer errors', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: 'invalid_request',
				error_description: 'Group Private customer group could not be found.',
			},
			{ status: 400 },
		),
	);
	await expect(
		createTeamViewerOperation('contactGroups.list')(ctx, {
			name: 'Private customer group',
		}),
	).rejects.toThrow('Group [REDACTED] could not be found.');
});

it('surfaces a failed OAuth refresh without replaying the rejected write', async () => {
	const authContext = {
		...ctx,
		_refreshAuth: jest
			.fn()
			.mockRejectedValue(new Error('Reconnect TeamViewer')),
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ error: 'invalid_token' }, { status: 401 }),
		);
	await expect(
		createTeamViewerOperation('managedDevices.updateDescription')(authContext, {
			id,
			deviceDescription: 'TV_test',
		}),
	).rejects.toThrow('Reconnect TeamViewer');
	expect(fetcher).toHaveBeenCalledTimes(1);
});

it.each([false, true])(
	'uses the factory token with an empty database key store (initialized: %s)',
	async (initialized) => {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'teamviewer', 'default');
			const corsair = createCorsair({
				plugins: [teamviewer({ key: token })],
				database: db.db,
				kek: '0123456789abcdef0123456789abcdef',
			});
			const keys = corsair.teamviewer.keys;
			if (initialized) await keys.issue_new_dek();
			const send = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json({ token_valid: true }));
			await corsair.teamviewer.api.account.ping({});
			expect(
				new Headers(send.mock.calls[0]?.[1]?.headers).get('authorization'),
			).toBe(`Bearer ${token}`);
			if (!initialized) await keys.issue_new_dek();
			await keys.set_api_key('stored-token');
			send.mockResolvedValueOnce(Response.json({ token_valid: true }));
			await corsair.teamviewer.api.account.ping({});
			expect(
				new Headers(send.mock.calls[1]?.[1]?.headers).get('authorization'),
			).toBe('Bearer stored-token');
		} finally {
			db.cleanup();
		}
	},
);
