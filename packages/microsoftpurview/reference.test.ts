import { ApiError } from 'corsair/http';
import { microsoftpurviewEndpointsNested as api } from './endpoints/catalog';
import type { MicrosoftPurviewContext } from './index';

const origin = 'https://graph.microsoft.com';
const audit = '/v1.0/security/auditLog/queries';
const labels = '/v1.0/security/labels/retentionLabels';
const queryId = 'd2117d06-9269-4852-bd06-f3483a3d9e60';
const labelId = '9563a605-e827-4324-a5a9-09efddff1e50';
const access = 'mock-graph-token';
const context = {
	key: access,
	options: {},
	$getAccountId: async () => 'mock-graph-account',
} as MicrosoftPurviewContext;
function reply(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			body === undefined
				? new Response(null, { status, headers })
				: Response.json(body, { status, headers }),
		);
}

test('passes a Graph continuation through only when it matches the current resource', async () => {
	const route = audit + '/' + queryId + '/records';
	const nextLink =
		origin + route + '?%24skiptoken=next-page&repeated=1&repeated=2';
	const fetcher = reply({
		value: [{ id: 'audit-first', operation: 'FileAccessed' }],
		'@odata.nextLink': nextLink,
	}).mockResolvedValueOnce(
		Response.json({ value: [{ id: 'audit-next', operation: 'FileModified' }] }),
	);
	const first = await api.auditRecords.list(context, {
		auditLogQueryId: queryId,
		top: 10,
	});
	expect(first).toHaveProperty(['@odata.nextLink'], nextLink);
	await expect(
		api.auditRecords.list(context, { auditLogQueryId: queryId, nextLink }),
	).resolves.toMatchObject({ value: [{ id: 'audit-next' }] });
	expect(fetcher).toHaveBeenNthCalledWith(
		1,
		origin + route + '?%24top=10',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetcher).toHaveBeenNthCalledWith(
		2,
		nextLink,
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Bearer ' + access);
	await expect(
		api.auditRecords.list(context, {
			auditLogQueryId: queryId,
			nextLink: 'https://example.com' + route + '?%24skiptoken=next-page',
		}),
	).rejects.toThrow('nextLink must be a Microsoft Graph continuation');
});

test('removes continuation parameters echoed by Graph without rewriting the request', async () => {
	const encoded = 'opaque%2Bvalue%2Fwith%3Dpadding';
	const decoded = 'opaque+value/with=padding';
	const nextLink =
		origin + audit + '/' + queryId + '/records?%24skiptoken=' + encoded;
	const fetcher = reply(
		{
			error: {
				code: 'BadRequest',
				message: 'Invalid cursor ' + decoded,
				[encoded]: 'detail',
			},
		},
		400,
	);
	const error = await api.auditRecords
		.list(context, { auditLogQueryId: queryId, nextLink })
		.catch((reason: unknown) => reason);
	expect(error).toBeInstanceOf(ApiError);
	const serialized = String(error) + JSON.stringify(error);
	expect(serialized).not.toContain(encoded);
	expect(serialized).not.toContain(decoded);
	expect(fetcher.mock.calls[0]?.[0]).toBe(nextLink);
});

test('submits the documented audit query fields', async () => {
	const body = {
		displayName: 'SharePoint audit search',
		filterStartDateTime: '2026-02-01T00:00:00Z',
		filterEndDateTime: '2026-02-02T00:00:00Z',
		serviceFilter: 'SharePoint',
	};
	const fetcher = reply({ id: queryId, ...body, status: 'notStarted' }, 201);
	await expect(api.auditQueries.create(context, body)).resolves.toHaveProperty(
		'id',
		queryId,
	);
	expect(fetcher).toHaveBeenCalledWith(
		origin + audit,
		expect.objectContaining({ method: 'POST', body: JSON.stringify(body) }),
	);
});

test('deletes a retention label and accepts the documented empty 204', async () => {
	const fetcher = reply(undefined, 204);
	await expect(
		api.retentionLabels.delete(context, { retentionLabelId: labelId }),
	).resolves.toEqual({ success: true });
	expect(fetcher).toHaveBeenCalledWith(
		origin + labels + '/' + labelId,
		expect.objectContaining({ method: 'DELETE' }),
	);
});

test('does not retry the daily Audit Search submission quota', async () => {
	const fetcher = reply(
		{
			error: { code: 'TooManyRequests', message: 'Please retry again later.' },
		},
		429,
		{ 'Retry-After': '1' },
	).mockResolvedValueOnce(Response.json({ id: queryId }));
	const error = await api.auditQueries
		.create(context, { displayName: 'SharePoint audit search' })
		.catch((reason: unknown) => reason);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({ status: 429, retryAfter: 1_000 });
	expect(String(error)).toContain('TooManyRequests');
	expect(fetcher).toHaveBeenCalledTimes(1);
});

test.each(['', ' ', '-'])(
	'preserves the Graph error with %j as the description',
	async (descriptionForAdmins) => {
		reply(
			{ error: { code: 'BadRequest', message: 'The request is invalid.' } },
			400,
		);
		await expect(
			api.retentionLabels.update(context, {
				retentionLabelId: labelId,
				descriptionForAdmins,
			}),
		).rejects.toThrow(/The request is invalid\. \(BadRequest\)/);
	},
);

test('removes secret fields from serialized audit data', async () => {
	reply({
		value: [
			{
				id: 'audit-first',
				operation: 'FileAccessed',
				userId: 'test-actor',
				auditData: {
					raw: '{"Operation":"FileAccessed","connectionString":"AccountKey=mock-key","ClientIP":"192.0.2.1","UserId":"test-actor"}',
				},
			},
		],
	});
	await expect(
		api.auditRecords.list(context, { auditLogQueryId: queryId }),
	).resolves.toEqual({
		value: [
			{
				id: 'audit-first',
				operation: 'FileAccessed',
				auditData: { raw: '{"Operation":"FileAccessed"}' },
			},
		],
	});
});

test('binds an event-based label to a validated Graph event type and acknowledges an empty update', async () => {
	const fetcher = reply({ id: labelId }, 201).mockResolvedValueOnce(
		new Response(null, { status: 204 }),
	);
	const fields = {
		displayName: 'End of contract retention',
		actionAfterRetentionPeriod: 'none' as const,
		behaviorDuringRetentionPeriod: 'retain' as const,
		retentionTrigger: 'dateOfEvent' as const,
		retentionDuration: {
			'@odata.type':
				'#microsoft.graph.security.retentionDurationInDays' as const,
			days: 365,
		},
	};
	await expect(api.retentionLabels.create(context, fields)).rejects.toThrow(
		'requires retentionEventTypeId',
	);
	for (const invalidId of ['', "fake')/invalid"]) {
		await expect(
			api.retentionLabels.create(context, {
				...fields,
				retentionEventTypeId: invalidId,
			}),
		).rejects.toThrow();
	}
	expect(fetcher).not.toHaveBeenCalled();
	await api.retentionLabels.create(context, {
		...fields,
		retentionEventTypeId: queryId,
	});
	const body = JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body));
	expect(body['retentionEventType@odata.bind']).toBe(
		`${origin}/v1.0/security/triggerTypes/retentionEventTypes('${queryId}')`,
	);
	expect(body).not.toHaveProperty('retentionEventTypeId');
	await expect(
		api.retentionLabels.update(context, {
			retentionLabelId: labelId,
			descriptionForAdmins: 'Updated',
		}),
	).resolves.toEqual({ success: true });
});
