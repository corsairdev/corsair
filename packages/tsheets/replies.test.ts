import type { CorsairEndpoint } from 'corsair/core';
import { createTsheetsOperation } from './endpoints';
import { tsheetsOperations } from './endpoints/manifest';
import type { TsheetsOperationId } from './endpoints/operation-types';
import type { TsheetsContext } from './index';
import { asRecord } from './privacy';

const KEY = 'mock-tsheets-access-token';
// `unknown` because each case sends its own reply.
const call = (id: string, input: unknown, body: unknown, status = 200) => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			typeof body === 'string'
				? new Response(body, { status })
				: Response.json(body, { status }),
		);
	const invoke = createTsheetsOperation(
		id as TsheetsOperationId,
	) as CorsairEndpoint<TsheetsContext, unknown, unknown>;
	return invoke({ key: KEY } as TsheetsContext, input);
};

/** The list a route returns: `results.schedule_calendars` for scheduleCalendars.list. */
const listOf = (output: Record<string, unknown> | undefined) =>
	Object.entries(
		asRecord(asRecord(asRecord(output?.properties).results).properties),
	);
const lists = tsheetsOperations.flatMap(({ id, method, output }) => {
	const [first] = listOf(output);
	return method === 'GET' && first && asRecord(first[1]).type === 'object'
		? [[id, first[0]] as const]
		: [];
});
const inputs: Record<string, unknown> = Object.fromEntries(
	(require('./wire-fixtures.json') as { id: string; input: unknown }[]).map(
		({ id, input }) => [id, input],
	),
);

describe('what QuickBooks Time really sends', () => {
	it('covers schedule calendars', () => {
		expect(lists.map(([id]) => id)).toContain('scheduleCalendars.list');
	});

	it.each(lists)('%s reads an empty list sent as []', async (id, name) => {
		await expect(
			call(id, inputs[id], {
				results: { [name]: [] },
				more: false,
				supplemental_data: [],
			}),
		).resolves.toMatchObject({ results: { [name]: {} } });
	});

	it('reads numbers sent as text, and text sent as a number', async () => {
		await expect(
			call(
				'scheduleCalendars.list',
				{},
				{
					results: {
						schedule_calendars: { '72595': { id: '72595', name: 2026 } },
					},
					more: false,
				},
			),
		).resolves.toEqual({
			results: { schedule_calendars: { '72595': { id: 72595, name: '2026' } } },
			more: false,
		});
	});

	it('reads settings that mix 0 and "1", with add-ons that have none', async () => {
		await expect(
			call(
				'effectiveSettings.list',
				{},
				{
					results: {
						effective_settings: {
							general: { settings: { calculate_overtime: 1, pto_entry: '1' } },
							alerts: { settings: { installed: '1' } },
							approvals: { settings: { installed: 0 } },
							dcaa: { settings: [] },
						},
					},
				},
			),
		).resolves.toEqual({
			results: {
				effective_settings: {
					general: { settings: { calculate_overtime: '1', pto_entry: 1 } },
					alerts: { settings: { installed: 1 } },
					approvals: { settings: { installed: '0' } },
					dcaa: { settings: {} },
				},
			},
		});
	});

	it('keeps an ID too long for a number exactly as sent', async () => {
		await expect(
			call(
				'scheduleCalendars.list',
				{},
				{
					results: { schedule_calendars: { a: { id: '90071992547409931' } } },
				},
			),
		).resolves.toEqual({
			results: { schedule_calendars: { a: { id: '90071992547409931' } } },
		});
	});

	it('hands over results of a shape the documentation does not have', async () => {
		const list = { results: { schedule_calendars: [{ id: 72595 }] } };
		await expect(call('scheduleCalendars.list', {}, list)).resolves.toEqual(
			list,
		);
	});

	it('does not report a change that went through as unknown', async () => {
		const done = {
			results: { schedule_events: { '1': { _status_code: '200', notes: {} } } },
		};
		await expect(
			call('scheduleEvents.create', inputs['scheduleEvents.create'], done),
		).resolves.toMatchObject({ results: { schedule_events: { '1': {} } } });
	});

	it('still takes secrets out of a reply of another shape', async () => {
		const reply = await call(
			'effectiveSettings.list',
			{},
			{
				results: { effective_settings: [{ emp_panel_passwd: 'mock-panel' }] },
			},
		);
		expect(JSON.stringify(reply)).not.toContain('mock-panel');
	});

	it('refuses a page that is no QuickBooks Time reply, without repeating it', async () => {
		await expect(
			call('scheduleCalendars.list', {}, '<html>Ana Diaz</html>'),
		).rejects.toThrow(
			/^QuickBooks Time scheduleCalendars\.list answered HTTP 200 with something other than results \(reply: Invalid input/,
		);
	});
});
