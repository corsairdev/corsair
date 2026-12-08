import { createCorsair } from 'corsair';
import { errorHandlers } from './error-handlers';
import { zohocreator } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const account = { accountOwnerName: 'jason18', appLinkName: 'zylker-store' };
const report = { ...account, reportLinkName: 'All_Orders' };
const api = () =>
	createCorsair({ plugins: [zohocreator({ key: 'fixture-access-token' })] })
		.zohocreator.api;

function json(body: object, headers?: Record<string, string>): Response {
	return Response.json(body, { headers });
}

afterEach(() => jest.restoreAllMocks());

test('follows the record_cursor response header on the same report', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json(
				{
					code: 3000,
					data: [{ ID: '52129000008009043', Single_Line: 'Warehouse' }],
				},
				{ record_cursor: 'opaque-next-page' },
			),
		)
		.mockResolvedValueOnce(json({ code: 3000, data: [] }));
	const records = api().records;
	const first = await records.list({ ...report, max_records: 200 });
	expect(first).toEqual({
		nextCursor: 'opaque-next-page',
		page: {
			code: 3000,
			data: [{ ID: '52129000008009043', Single_Line: 'Warehouse' }],
		},
	});
	await expect(
		records.list({
			...report,
			max_records: 200,
			recordCursor: first.nextCursor ?? undefined,
		}),
	).resolves.toMatchObject({ page: { code: 3000, data: [] } });
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.com/creator/v2.1/data/jason18/zylker-store/report/All_Orders?max_records=200',
	);
	expect(fetch.mock.calls[1]?.[0]).toBe(
		'https://www.zohoapis.com/creator/v2.1/data/jason18/zylker-store/report/All_Orders?max_records=200',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
	expect(fetch.mock.calls[1]?.[1]?.method).toBe('GET');
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('record_cursor'),
	).toBe('opaque-next-page');
});

test('maps the documented missing-record code inside HTTP 200', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		json({
			code: 3190,
			message: 'No record with ID "3888833000000114027" found.',
		}),
	);
	const error = await api()
		.records.get({ ...report, recordId: '3888833000000114027' })
		.catch((reason: Error) => reason);
	expect(error).toMatchObject({
		status: 404,
		body: { code: 3190 },
		message: expect.stringContaining('No record with ID'),
	});
	expect(String(error)).not.toContain('3888833000000114027');
	expect(
		error instanceof Error && errorHandlers.NOT_FOUND_ERROR.match(error),
	).toBe(true);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.com/creator/v2.1/data/jason18/zylker-store/report/All_Orders/3888833000000114027',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
});

test('posts a documented fields-and-workflow envelope to Add Records', async () => {
	const result = {
		code: 3000,
		result: [
			{
				code: 3000,
				data: { Single_Line: 'Single Line of Text', ID: '3888833000000121607' },
				message: 'Data Added Successfully!',
			},
		],
	};
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(json(result));
	await expect(
		api().records.create({
			...account,
			formLinkName: 'Orders',
			data: { Single_Line: 'Single Line of Text' },
			skip_workflow: ['form_workflow', 'schedules'],
			result: { fields: ['Single_Line'] },
		}),
	).resolves.toEqual(result);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.com/creator/v2.1/data/jason18/zylker-store/form/Orders',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		data: { Single_Line: 'Single Line of Text' },
		skip_workflow: ['form_workflow', 'schedules'],
		result: { fields: ['Single_Line'] },
	});
});

test('deletes a record in development with the documented demo-user header', async () => {
	const result = {
		code: 3000,
		data: { ID: 3888833000000114027 },
		message: 'Record Deleted Successfully!',
	};
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(json(result));
	await expect(
		api().records.delete({
			...report,
			recordId: '3888833000000114027',
			environment: 'development',
			demoUserName: 'demouser_1',
			skip_workflow: ['form_workflow'],
			result: { message: true, tasks: true },
		}),
	).resolves.toEqual(result);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.com/creator/v2.1/data/jason18/zylker-store/report/All_Orders/3888833000000114027',
	);
	const request = fetch.mock.calls[0]?.[1];
	expect(request?.method).toBe('DELETE');
	expect(new Headers(request?.headers).get('environment')).toBe('development');
	expect(new Headers(request?.headers).get('demo_user_name')).toBe(
		'demouser_1',
	);
	expect(JSON.parse(String(request?.body))).toEqual({
		skip_workflow: ['form_workflow'],
		result: { message: true, tasks: true },
	});
});

test('uses the regional OAuth endpoint and the documented application auth header', async () => {
	const plugin = zohocreator({ key: 'fixture-access-token', region: 'eu' });
	expect(plugin.oauthConfig?.tokenUrl).toBe(
		'https://accounts.zoho.eu/oauth/v2/token',
	);
	expect(plugin.oauthConfig?.authParams).toMatchObject({
		access_type: 'offline',
	});
	const result = {
		code: 3000,
		applications: [
			{ application_name: 'Zylker Store', link_name: 'zylker-store' },
		],
	};
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(json(result));
	await expect(
		createCorsair({ plugins: [plugin] }).zohocreator.api.applications.list({}),
	).resolves.toEqual(result);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.eu/creator/v2.1/meta/applications',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken fixture-access-token');
});

test('uses the component private link for all published routes without a connection', async () => {
	const result = { code: 3000, data: [{ ID: '3888833000000114027' }] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(() => Promise.resolve(json(result)));
	const createResult = { code: 3000, data: { ID: '3888833000000114027' } };
	fetch
		.mockResolvedValueOnce(json(createResult))
		.mockResolvedValueOnce(json(createResult));
	const { publishedRecords } = createCorsair({
		plugins: [zohocreator({ region: 'eu' })],
	}).zohocreator.api;
	const privateLink = '1223456789poiuyytrewq';
	await expect(
		publishedRecords.create({
			...account,
			formLinkName: 'Orders',
			privateLink,
			data: { Single_Line: 'Warehouse' },
		}),
	).resolves.toEqual(createResult);
	await expect(
		publishedRecords.get({
			...report,
			recordId: '3888833000000114027',
			privateLink,
		}),
	).resolves.toEqual(createResult);
	await expect(
		publishedRecords.list({ ...report, privateLink }),
	).resolves.toMatchObject({ page: result });
	expect(
		fetch.mock.calls.map(([url, request]) => [
			String(url),
			request?.method,
			new Headers(request?.headers).get('authorization'),
		]),
	).toEqual([
		[
			'https://www.zohoapis.eu/creator/v2.1/publish/jason18/zylker-store/form/Orders?privatelink=1223456789poiuyytrewq',
			'POST',
			null,
		],
		[
			'https://www.zohoapis.eu/creator/v2.1/publish/jason18/zylker-store/report/All_Orders/3888833000000114027?privatelink=1223456789poiuyytrewq',
			'GET',
			null,
		],
		[
			'https://www.zohoapis.eu/creator/v2.1/publish/jason18/zylker-store/report/All_Orders?privatelink=1223456789poiuyytrewq',
			'GET',
			null,
		],
	]);
});

test('preserves a JSON attachment with a non-provider code field', async () => {
	const content = '{"code":200,"value":"report"}';
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response(content, {
			headers: { 'content-type': 'application/json' },
		}),
	);
	await expect(
		api().files.download({
			...report,
			recordId: '3888833000000114027',
			fieldLinkName: 'Attachment',
		}),
	).resolves.toMatchObject({ contentType: 'application/json' });
});

test('omits undefined record members while rejecting non-finite numbers', async () => {
	const result = {
		code: 3000,
		data: { ID: '3888833000000114027' },
		message: 'Data Updated Successfully!',
	};
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(json(result));
	const args = { ...report, recordId: '3888833000000114027' };
	await api().records.update({
		...args,
		data: { Address: { line1: 'North Street', line2: undefined } },
	});
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
		data: { Address: { line1: 'North Street' } },
	});
	await expect(
		api().records.update({ ...args, data: { Score: Number.NaN } }),
	).rejects.toThrow('data.<key>');
	expect(fetch).toHaveBeenCalledTimes(1);
});

test('rejects non-finite nested record values before calling Zoho', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api().records.update({
			...report,
			recordId: '3888833000000114027',
			data: { Score: [Number.NaN] },
		}),
	).rejects.toThrow(/invalid input/i);
	expect(fetch).not.toHaveBeenCalled();
});

test('redacts a provider email even when a submitted value overlaps its domain', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				code: 3100,
				message: 'Owner alice.smith@example.test is unavailable',
			},
			{ status: 400 },
		),
	);
	const error = await api()
		.records.update({
			...report,
			recordId: '3888833000000114027',
			data: { Domain: 'example.test' },
		})
		.catch((error: Error) => error);
	expect(error).toMatchObject({
		message: expect.stringContaining('Owner [REDACTED] is unavailable'),
	});
	expect(JSON.stringify(error)).not.toContain('alice.smith');
});
