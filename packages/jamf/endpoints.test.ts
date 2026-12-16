import { ApiError } from 'corsair/http';
import { createJamfTokenResolver } from './auth';
import { jamfApiError } from './client';
import { createJamfOperation } from './endpoints';
import type { JamfOperationId } from './endpoints/operation-types';
import type { JamfContext } from './index';

const origin = 'https://sandbox.jamfcloud.com';
const token = 'mock-access-token';
const ctx = {
	key: JSON.stringify({ origin, token }),
	options: {},
	db: {},
} as JamfContext;

const building = {
	id: '1',
	name: 'Apple Park',
	streetAddress1: 'The McIntosh Tree',
	streetAddress2: 'One Apple Park Way',
	city: 'Cupertino',
	stateProvince: 'California',
	zipPostalCode: '95014',
	country: 'The United States of America',
};
const category = { id: '1', name: 'The Best', priority: 9 };
const department = { id: '1', name: 'Department of Redundancy Department' };
const phone = {
	id: '1',
	name: 'iPad',
	model: 'iPad 5th Generation (Wi-Fi)',
	modelIdentifier: 'iPad6,11',
	type: 'ios',
};
const computer = { id: '1', general: { name: 'MacBook Pro' } };
const page = { page: 0, 'page-size': 100 };
const pageQuery = '?page=0&page-size=100';
const href = { id: '1', href: 'https://yourJamfProUrl.jamf/api/v1/resource/1' };
const accepted = { ok: true, status: 204 };
const list = <T>(record: T) => ({ totalCount: 1, results: [record] });

const examples = [
	[
		'buildings.list',
		'GET',
		'/v1/buildings' + pageQuery + '&sort=id%3Aasc',
		{ ...page, sort: ['id:asc'] },
		undefined,
		200,
		list(building),
		list(building),
	],
	[
		'buildings.get',
		'GET',
		'/v1/buildings/1',
		{ id: '1' },
		undefined,
		200,
		building,
		building,
	],
	[
		'buildings.create',
		'POST',
		'/v1/buildings',
		{ name: 'Apple Park', city: 'Cupertino' },
		{ name: 'Apple Park', city: 'Cupertino' },
		201,
		href,
		{ id: '1' },
	],
	[
		'buildings.update',
		'PUT',
		'/v1/buildings/1',
		{ id: '1', name: 'Apple Park' },
		{ name: 'Apple Park' },
		200,
		building,
		building,
	],
	[
		'buildings.delete',
		'DELETE',
		'/v1/buildings/1',
		{ id: '1' },
		undefined,
		204,
		undefined,
		accepted,
	],
	[
		'buildings.deleteMany',
		'POST',
		'/v1/buildings/delete-multiple',
		{ ids: ['1'] },
		{ ids: ['1'] },
		204,
		undefined,
		accepted,
	],
	[
		'categories.list',
		'GET',
		'/v1/categories' + pageQuery,
		page,
		undefined,
		200,
		list(category),
		list(category),
	],
	[
		'categories.get',
		'GET',
		'/v1/categories/1',
		{ id: '1' },
		undefined,
		200,
		category,
		category,
	],
	[
		'categories.create',
		'POST',
		'/v1/categories',
		{ name: 'The Best', priority: 9 },
		{ name: 'The Best', priority: 9 },
		201,
		href,
		{ id: '1' },
	],
	[
		'categories.update',
		'PUT',
		'/v1/categories/1',
		{ id: '1', name: 'The Best', priority: 9 },
		{ name: 'The Best', priority: 9 },
		200,
		category,
		category,
	],
	[
		'categories.delete',
		'DELETE',
		'/v1/categories/1',
		{ id: '1' },
		undefined,
		204,
		undefined,
		accepted,
	],
	[
		'categories.deleteMany',
		'POST',
		'/v1/categories/delete-multiple',
		{ ids: ['1'] },
		{ ids: ['1'] },
		204,
		undefined,
		accepted,
	],
	[
		'departments.list',
		'GET',
		'/v1/departments' + pageQuery,
		page,
		undefined,
		200,
		list(department),
		list(department),
	],
	[
		'departments.get',
		'GET',
		'/v1/departments/1',
		{ id: '1' },
		undefined,
		200,
		department,
		department,
	],
	[
		'departments.create',
		'POST',
		'/v1/departments',
		{ name: department.name },
		{ name: department.name },
		201,
		href,
		{ id: '1' },
	],
	[
		'departments.update',
		'PUT',
		'/v1/departments/1',
		{ id: '1', name: department.name },
		{ name: department.name },
		200,
		department,
		department,
	],
	[
		'departments.delete',
		'DELETE',
		'/v1/departments/1',
		{ id: '1' },
		undefined,
		204,
		undefined,
		accepted,
	],
	[
		'departments.deleteMany',
		'POST',
		'/v1/departments/delete-multiple',
		{ ids: ['1'] },
		{ ids: ['1'] },
		204,
		undefined,
		accepted,
	],
	[
		'computers.list',
		'GET',
		'/v4/computers-inventory?section=GENERAL&section=HARDWARE&page=0&page-size=100',
		{ ...page, section: ['GENERAL', 'HARDWARE'] },
		undefined,
		200,
		list(computer),
		list(computer),
	],
	[
		'computers.get',
		'GET',
		'/v4/computers-inventory/1?section=GENERAL',
		{ id: '1', section: ['GENERAL'] },
		undefined,
		200,
		computer,
		computer,
	],
	[
		'mobileDevices.list',
		'GET',
		'/v2/mobile-devices' + pageQuery,
		page,
		undefined,
		200,
		list(phone),
		list(phone),
	],
	[
		'mobileDevices.get',
		'GET',
		'/v2/mobile-devices/1',
		{ id: '1' },
		undefined,
		200,
		phone,
		phone,
	],
	[
		'sites.list',
		'GET',
		'/v1/sites',
		{},
		undefined,
		200,
		[{ id: '1', name: 'Site 1' }],
		[{ id: '1', name: 'Site 1' }],
	],
	[
		'inventory.getStatistics',
		'GET',
		'/v1/inventory-information',
		{},
		undefined,
		200,
		{
			managedComputers: 1200,
			unmanagedComputers: 1100,
			managedDevices: 1200,
			unmanagedDevices: 1100,
		},
		{
			managedComputers: 1200,
			unmanagedComputers: 1100,
			managedDevices: 1200,
			unmanagedDevices: 1100,
		},
	],
	[
		'version.get',
		'GET',
		'/v1/jamf-pro-version',
		{},
		undefined,
		200,
		{ version: '10.9.0' },
		{ version: '10.9.0' },
	],
] satisfies [
	JamfOperationId,
	string,
	string,
	Record<string, unknown>,
	unknown,
	number,
	unknown,
	unknown,
][];

it.each(examples)(
	'%s sends the documented request and parses the result',
	async (id, method, route, args, body, status, response, expected) => {
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				response === undefined
					? new Response(null, { status })
					: Response.json(response, { status }),
			);
		const call = createJamfOperation(id) as (
			context: JamfContext,
			input: Record<string, unknown>,
		) => Promise<unknown>;
		expect(await call(ctx, args)).toEqual(expected);
		expect(send).toHaveBeenCalledTimes(1);
		const [target, request] = send.mock.calls[0] ?? [];
		expect(String(target)).toBe(origin + '/api' + route);
		expect(request?.method).toBe(method);
		expect(request?.body).toBe(
			body === undefined ? undefined : JSON.stringify(body),
		);
		expect(new Headers(request?.headers).get('authorization')).toBe(
			`Bearer ${token}`,
		);
	},
);

it('pages buildings and keeps the page total', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ totalCount: 1, results: [building] }),
		)
		.mockResolvedValueOnce(Response.json({ totalCount: 1, results: [] }));
	const get = createJamfOperation('buildings.list');
	expect(await get(ctx, { page: 0, 'page-size': 1 })).toEqual(list(building));
	expect(await get(ctx, { page: 1, 'page-size': 1 })).toEqual({
		totalCount: 1,
		results: [],
	});
	expect(send.mock.calls.map(([url]) => new URL(String(url)).search)).toEqual([
		'?page=0&page-size=1',
		'?page=1&page-size=1',
	]);
});

it.each(['', ' '])(
	'keeps the full vendor error when sensitive and regular strings contain %p',
	async (value) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					httpStatus: 400,
					errors: [
						{
							code: '8675309',
							field: 'Name',
							description:
								"I've just picked up a fault in the AE35 unit. It's going to go 100% failure in 72 hours",
							id: '3',
						},
					],
				},
				{ status: 400 },
			),
		);
		const error = await createJamfOperation('buildings.create')(ctx, {
			name: 'Apple Park',
			streetAddress1: value,
			city: value,
		}).catch((error: unknown) => error);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe(
			"Jamf Pro 400: Name I've just picked up a fault in the AE35 unit. It's going to go 100% failure in 72 hours (8675309)",
		);
		expect((error as ApiError).request).toEqual({
			method: 'POST',
			url: '/v1/buildings',
		});
	},
);

it('preserves diagnostic vocabulary and scrubs contact details and overlaps with a vendor address', async () => {
	const statement =
		'Section GENERAL was refused. Contact support@jamf.com or staff@private.invalid and +14155550100.';
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: statement }, { status: 400 }),
		);
	await expect(
		createJamfOperation('computers.get')(ctx, {
			id: '1',
			section: ['GENERAL'],
		}),
	).rejects.toThrow(
		'Section GENERAL was refused. Contact support@jamf.com or [REDACTED] and [REDACTED].',
	);
	expect(send).toHaveBeenCalledTimes(1);
	const error = jamfApiError(
		{ method: 'POST', url: '/v1/buildings' },
		new Response(null, { status: 400 }),
		{
			message:
				'Private Client support@jamf.com rejected. See developer.jamf.com.',
		},
		['Private Client support@jamf.com'],
	);
	expect(error.message).toBe(
		'Jamf Pro 400: [REDACTED] rejected. See developer.jamf.com.',
	);
});

it('refuses unknown fields and empty bulk deletes before any HTTP request', async () => {
	const send = jest.spyOn(globalThis, 'fetch');
	await expect(
		createJamfOperation('buildings.create')(ctx, {
			name: 'Apple Park',
			surprise: true,
		} as never),
	).rejects.toThrow('Accepted fields: name');
	await expect(
		createJamfOperation('buildings.deleteMany')(ctx, { ids: [] }),
	).rejects.toThrow('ids');
	expect(send).not.toHaveBeenCalled();
});

it('reports empty reads and writes and acknowledges unexpected successful write content without returning it', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(new Response(null, { status: 201 }))
		.mockResolvedValueOnce(
			Response.json({ id: ['bad'], password: 'private' }, { status: 201 }),
		);
	expect(await createJamfOperation('version.get')(ctx, {})).toEqual({
		ok: true,
		status: 200,
	});
	expect(
		await createJamfOperation('buildings.create')(ctx, { name: 'Apple Park' }),
	).toEqual({ ok: true, status: 201 });
	expect(
		await createJamfOperation('buildings.create')(ctx, { name: 'Apple Park' }),
	).toEqual({ ok: true, status: 201 });
});

it('omits sensitive and unknown inventory fields at every depth', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: '1',
			udid: 'inventory-identifier',
			general: { name: 'MacBook Pro', lastLoggedInUsernameMdm: 'private-user' },
			userAndLocation: { email: 'private' },
			unknown: { token: 'secret' },
		}),
	);
	expect(await createJamfOperation('computers.get')(ctx, { id: '1' })).toEqual(
		computer,
	);
});

it('fails promptly for a Retry-After beyond the total 60-second budget', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Too many requests' },
				{ status: 429, headers: { 'Retry-After': '61' } },
			),
		);
	await expect(
		createJamfOperation('version.get')(ctx, {}),
	).rejects.toMatchObject({ status: 429, retryAfter: 61000 });
	expect(send).toHaveBeenCalledTimes(1);
});

it('retries a short 429 after the documented Retry-After and returns the next response', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Too many requests' },
				{ status: 429, headers: { 'Retry-After': '0' } },
			),
		)
		.mockResolvedValueOnce(Response.json({ version: '10.9.0' }));
	expect(await createJamfOperation('version.get')(ctx, {})).toEqual({
		version: '10.9.0',
	});
	expect(send).toHaveBeenCalledTimes(2);
});

it('limits 429 handling to four sends and does not retry a failed write', async () => {
	const send = jest.spyOn(globalThis, 'fetch');
	for (let index = 0; index < 4; index++) {
		send.mockResolvedValueOnce(
			Response.json(
				{ message: 'Too many requests' },
				{ status: 429, headers: { 'Retry-After': '0' } },
			),
		);
	}
	await expect(
		createJamfOperation('version.get')(ctx, {}),
	).rejects.toMatchObject({ status: 429 });
	expect(send).toHaveBeenCalledTimes(4);
	send.mockResolvedValueOnce(
		Response.json({ message: 'Service unavailable' }, { status: 503 }),
	);
	await expect(
		createJamfOperation('buildings.create')(ctx, { name: 'Apple Park' }),
	).rejects.toMatchObject({ status: 503 });
	expect(send).toHaveBeenCalledTimes(5);
});

it('handles a large error message without runaway regex work', () => {
	const start = Date.now();
	const error = jamfApiError(
		{ method: 'GET', url: '/v1/buildings' },
		new Response(null, { status: 400 }),
		{ message: `${'a'.repeat(200_000)}@ jamf.com` },
		[],
	);
	expect(error.status).toBe(400);
	expect(Date.now() - start).toBeLessThan(process.env.CI ? 10_000 : 2_000);
});

it('omits legacy and current MDM account identities on list and get', async () => {
	const raw = {
		general: {
			mdmCapable: {
				capable: true,
				capableUsers: ['first-user'],
				userManagementInfo: [{ capableUser: 'second-user' }],
			},
		},
	};
	const result = { general: { mdmCapable: { capable: true } } };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(raw))
		.mockResolvedValueOnce(Response.json({ totalCount: 1, results: [raw] }));
	expect(await createJamfOperation('computers.get')(ctx, { id: '1' })).toEqual(
		result,
	);
	expect(await createJamfOperation('computers.list')(ctx, {})).toEqual({
		totalCount: 1,
		results: [result],
	});
});

it('preserves a rejection when bulk IDs exceed JavaScript argument limits', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Record 150000 could not be deleted.' },
				{ status: 400 },
			),
		);
	const ids = Array.from({ length: 160_000 }, (_, index) => String(index + 1));
	await expect(
		createJamfOperation('buildings.deleteMany')(ctx, { ids }),
	).rejects.toMatchObject({
		status: 400,
		message: 'Jamf Pro 400: Record [REDACTED] could not be deleted.',
	});
});

it('keeps the original provider error when a caller string contains a lone surrogate', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: 'Invalid building name' }, { status: 400 }),
		);
	await expect(
		createJamfOperation('buildings.create')(ctx, { name: '\ud800x' }),
	).rejects.toMatchObject({
		status: 400,
		message: 'Jamf Pro 400: Invalid building name',
	});
});

it('prefers stored default credentials and falls back when the key manager is empty', async () => {
	const options = {
		instanceUrl: origin,
		clientId: 'option-id',
		clientSecret: 'option-secret',
	};
	const resolve = createJamfTokenResolver().resolve;
	const keys = {
		get_instance_url: async () => 'https://stored.jamfcloud.com',
		get_client_id: async () => 'stored-id',
		get_client_secret: async () => 'stored-secret',
	};
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () =>
			Response.json({ access_token: token, expires_in: 3600 }),
		);
	await resolve('default', options, keys);
	expect(
		new URLSearchParams(String(send.mock.calls[0]?.[1]?.body)).get('client_id'),
	).toBe('stored-id');
	const missing = async () => null;
	await resolve('default', options, {
		get_instance_url: missing,
		get_client_id: missing,
		get_client_secret: missing,
	});
	expect(
		new URLSearchParams(String(send.mock.calls[1]?.[1]?.body)).get('client_id'),
	).toBe('option-id');
});

it('uses the factory instance URL with stored credentials that have no instance URL', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ access_token: token, expires_in: 3600 }),
		);
	await createJamfTokenResolver().resolve(
		'north',
		{ instanceUrl: origin },
		{
			get_instance_url: async () => null,
			get_client_id: async () => 'stored-id',
			get_client_secret: async () => 'stored-secret',
		},
	);
	expect(String(send.mock.calls[0]?.[0])).toBe(origin + '/api/v1/oauth/token');
	const form = new URLSearchParams(String(send.mock.calls[0]?.[1]?.body));
	expect(form.get('client_id')).toBe('stored-id');
	expect(form.get('client_secret')).toBe('stored-secret');
});
