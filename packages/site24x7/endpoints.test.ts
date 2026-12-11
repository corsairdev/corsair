import { ApiError } from 'corsair/http';
import { site24x7ApiError } from './client';
import { createSite24x7Operation } from './endpoints';
import { Site24x7ManifestSchema } from './endpoints/manifest';
import type { Site24x7OperationId } from './endpoints/operation-types';
import type { Site24x7Context } from './index';
import fixtures from './reference-fixtures.json';
import manifest from './site24x7-manifest.json';

const token = 'mock-site24x7-oauth-token';
const context = {
	key: token,
	options: { region: 'eu' },
	db: {},
} as Site24x7Context;

function assertRequest(
	send: jest.SpiedFunction<typeof fetch>,
	method: string,
	path: string,
	body?: unknown,
) {
	const [target, request] = send.mock.calls[0] ?? [];
	expect(String(target)).toBe(`https://www.site24x7.eu/api${path}`);
	expect(request?.method).toBe(method);
	const headers = new Headers(request?.headers);
	expect(headers.get('authorization')).toBe(`Zoho-oauthtoken ${token}`);
	expect(headers.get('accept')).toBe(
		method === 'GET' && /^\/monitors\/\d+$/.test(path)
			? 'application/json; version=2.1'
			: 'application/json; version=2.0',
	);
	if (body !== undefined) {
		expect(headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(request?.body))).toEqual(body);
	} else {
		expect(request?.body).toBeUndefined();
	}
}

it.each(fixtures)(
	'parses the response example and sends the documented request for $id',
	async (test) => {
		expect(test.responses.length).toBeGreaterThan(0);
		for (const response of test.responses) {
			const send = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json(response));
			const call = createSite24x7Operation(test.id as Site24x7OperationId) as (
				ctx: Site24x7Context,
				input: object,
			) => Promise<unknown>;
			expect(await call(context, test.args)).toEqual(response);
			const params = new URLSearchParams();
			for (const [name, value] of Object.entries(test.query))
				params.append(name, String(value));
			assertRequest(
				send,
				test.method,
				`${test.path}${params.size ? `?${params}` : ''}`,
				test.body ?? undefined,
			);
			send.mockRestore();
		}
	},
);

it('sends typed status toggles and a comma-separated status filter', async () => {
	const response = {
		code: 0,
		message: 'success',
		data: {
			monitors: [
				{
					monitor_id: '726000000002101',
					name: 'DNS',
					monitor_type: 'DNS',
					status: 0,
				},
			],
			monitors_count: { up: 1 },
		},
	};
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	expect(
		await createSite24x7Operation('status.list')(context, {
			group_required: false,
			apm_required: true,
			status_required: '0,2,3',
		}),
	).toEqual(response);
	assertRequest(
		send,
		'GET',
		'/current_status?group_required=false&apm_required=true&status_required=0%2C2%2C3',
	);
});

it('creates the documented database tag over JSON', async () => {
	const body = {
		tag_name: 'Database',
		tag_type: 1,
		tag_value: 'MySQL',
		tag_color: '#AAB3D4',
	} as const;
	const send = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			code: 0,
			message: 'success',
			data: { tag_id: '113770000041271035', ...body },
		}),
	);
	expect(
		await createSite24x7Operation('tags.create')(context, body),
	).toMatchObject({ data: { tag_id: '113770000041271035' } });
	assertRequest(send, 'POST', '/tags', body);
});

it('deletes a monitor by its documented ID path', async () => {
	const send = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			code: 0,
			message: 'success',
			data: { resource_name: 'Display name for the monitor' },
		}),
	);
	expect(
		await createSite24x7Operation('monitors.delete')(context, {
			monitor_id: '72000078998922',
		}),
	).toMatchObject({ code: 0 });
	assertRequest(send, 'DELETE', '/monitors/72000078998922');
});

it('reports the documented monitor-not-found error without request data', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ code: 1002, message: 'Monitor does not exist.' },
				{ status: 404 },
			),
		);
	const error = await createSite24x7Operation('monitors.get')(context, {
		monitor_id: '72000078998922',
	}).catch((error: unknown) => error);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 404,
		message: 'Site24x7 404: Monitor does not exist. (1002)',
		request: { method: 'GET', url: '/monitors/{monitor_id}' },
	});
});

it.each(['', ' '])(
	'leaves the vendor reason intact when string input is %p',
	async (value) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ code: 1002, message: 'Monitor does not exist.' },
					{ status: 404 },
				),
			);
		await expect(
			createSite24x7Operation('tags.create')(context, {
				tag_name: 'Database',
				tag_value: value,
			}),
		).rejects.toThrow('Monitor does not exist. (1002)');
		const error = site24x7ApiError(
			{ method: 'POST', url: '/tags' },
			new Response(null, { status: 404 }),
			{ code: 1002, message: 'Monitor does not exist.' },
			[value],
		);
		expect(error.message).toBe('Site24x7 404: Monitor does not exist. (1002)');
	},
);

it('redacts a sent value and unrelated contact data while leaving field and enum names readable', async () => {
	const send = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				code: 1002,
				message:
					'tag_name Private database tag rejected. Valid tag_type: 1, 2. Reach admin@private.invalid.',
			},
			{ status: 400 },
		),
	);
	await expect(
		createSite24x7Operation('tags.create')(context, {
			tag_name: 'Private database tag',
			tag_type: 1,
		}),
	).rejects.toThrow(
		'tag_name [REDACTED] rejected. Valid tag_type: 1, 2. Reach [REDACTED].',
	);
	expect(send).toHaveBeenCalledTimes(1);
});

it('rejects unfamiliar fields locally and masks provider-added credential fields', async () => {
	const send = jest.spyOn(globalThis, 'fetch');
	await expect(
		createSite24x7Operation('tags.create')(context, {
			tag_name: 'Database',
			extra: true,
		} as never),
	).rejects.toThrow('Accepted fields');
	expect(send).not.toHaveBeenCalled();
	send.mockResolvedValueOnce(
		Response.json({
			code: 0,
			message: 'success',
			data: {
				monitor_id: '726000000002101',
				password: 'private',
				headers: { Authorization: 'private' },
			},
		}),
	);
	expect(
		await createSite24x7Operation('monitors.get')(context, {
			monitor_id: '726000000002101',
		}),
	).toEqual({
		code: 0,
		message: 'success',
		data: { monitor_id: '726000000002101' },
	});
});

it('keeps the 429 retry delay on an error that exceeds the total wait budget', async () => {
	const send = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				message: 'Too many requests',
			},
			{ status: 429, headers: { 'Retry-After': '61' } },
		),
	);
	await expect(
		createSite24x7Operation('monitors.list')(context, {}),
	).rejects.toMatchObject({ status: 429, retryAfter: 61000 });
	expect(send).toHaveBeenCalledTimes(1);
});

it('acknowledges empty reads and successful writes whose answers cannot be parsed', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(
			new Response('<html>unknown</html>', { status: 200 }),
		);
	expect(await createSite24x7Operation('monitors.list')(context, {})).toEqual({
		ok: true,
		status: 204,
	});
	expect(
		await createSite24x7Operation('tags.create')(context, {
			tag_name: 'Database',
		}),
	).toEqual({ ok: true, status: 200 });
});

it.each(['Li', 'customer-a.site24x7.com'])(
	'redacts a submitted tag value %p and keeps the vendor reason',
	async (tag_name) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					code: 1,
					message: `Tag ${tag_name} is unavailable. Contact support@site24x7.com.`,
				},
				{ status: 400 },
			),
		);
		await expect(
			createSite24x7Operation('tags.create')(context, { tag_name }),
		).rejects.toThrow(
			'Tag [REDACTED] is unavailable. Contact support@site24x7.com.',
		);
	},
);

it('validates the manifest used by the endpoint registry', () => {
	expect(Site24x7ManifestSchema.parse(manifest).operations).toHaveLength(25);
});
