import { createCorsair } from 'corsair/core';
import {
	maildroppaEndpointInputSchemas,
	maildroppaEndpointMeta,
} from './endpoints';
import { maildroppa } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [maildroppa({ key, permissions: { mode: 'open' } })],
}).maildroppa.api;

it('fields.list sends the documented GET request', async () => {
	const fixture = { fields: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['fields.list'].parse({});
	expect(await api.fields.list(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['fields.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.maildroppa.com/fields');
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('fields.create sends the documented POST request', async () => {
	const fixture = {};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['fields.create'].parse({
		body: {
			personalizationTagName: 'example',
			label: 'Weekly updates',
			fieldType: 'TEXT',
		},
	});
	expect(await api.fields.create(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['fields.create'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.maildroppa.com/fields');
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		personalizationTagName: 'example',
		label: 'Weekly updates',
		fieldType: 'TEXT',
	});
});

it('fields.archived sends the documented GET request', async () => {
	const fixture = { fields: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['fields.archived'].parse({});
	expect(await api.fields.archived(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['fields.archived'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/fields/archive',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('fields.update sends the documented PUT request', async () => {
	const fixture = {};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['fields.update'].parse({
		fieldId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { label: 'Weekly updates' },
	});
	expect(await api.fields.update(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['fields.update'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/fields/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ label: 'Weekly updates' });
});

it('fields.archive sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['fields.archive'].parse({
		fieldId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.fields.archive(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['fields.archive'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/fields/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('fields.deleteOption sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['fields.deleteOption'].parse({
		fieldId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		optionId: 'fcdd4650-7018-48b7-8d42-1fc8ab8bd379',
	});
	expect(await api.fields.deleteOption(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['fields.deleteOption'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/fields/e85fe415-70f1-4aab-84b7-387ffa301ffa/options/fcdd4650-7018-48b7-8d42-1fc8ab8bd379',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('fields.checkDeletion sends the documented GET request', async () => {
	const fixture = { fieldId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['fields.checkDeletion'].parse({
		fieldId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.fields.checkDeletion(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['fields.checkDeletion'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/fields/e85fe415-70f1-4aab-84b7-387ffa301ffa/permanent-delete-check',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('fields.restore sends the documented POST request', async () => {
	const fixture = {};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['fields.restore'].parse({
		fieldId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.fields.restore(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['fields.restore'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/fields/e85fe415-70f1-4aab-84b7-387ffa301ffa/restore',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('fields.usage sends the documented GET request', async () => {
	const fixture = { fieldId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['fields.usage'].parse({
		fieldId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.fields.usage(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['fields.usage'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/fields/e85fe415-70f1-4aab-84b7-387ffa301ffa/usage',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('forms.list sends the documented GET request', async () => {
	const fixture: never[] = [];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['forms.list'].parse({});
	expect(await api.forms.list(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['forms.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/form-builder',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('forms.embedding sends the documented GET request', async () => {
	const fixture = { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['forms.embedding'].parse({
		formId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.forms.embedding(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['forms.embedding'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/form-builder/e85fe415-70f1-4aab-84b7-387ffa301ffa/embedding',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('reports.growth sends the documented GET request', async () => {
	const fixture = { reportPeriod: {} };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['reports.growth'].parse({
		fromDate: '2026-08-02',
		toDate: '2026-08-02',
	});
	expect(await api.reports.growth(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['reports.growth'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/report/subscriber-status-change',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ fromDate: ['2026-08-02'], toDate: ['2026-08-02'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('reports.totals sends the documented GET request', async () => {
	const fixture = { reportPeriod: {} };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['reports.totals'].parse({
		fromDate: '2026-08-02',
		toDate: '2026-08-02',
	});
	expect(await api.reports.totals(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['reports.totals'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/report/subscriber-status-total',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ fromDate: ['2026-08-02'], toDate: ['2026-08-02'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('segments.list sends the documented GET request', async () => {
	const fixture: never[] = [];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['segments.list'].parse({});
	expect(await api.segments.list(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['segments.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.maildroppa.com/segments');
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('segments.create sends the documented POST request', async () => {
	const fixture = { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['segments.create'].parse({
		body: {
			name: 'Weekly updates',
			expression: {
				conditionGroups: [
					{
						conditions: [
							{
								subjectType: 'FIELD',
								fieldRef: { type: 'BUILT_IN', builtInField: 'FIRST_NAME' },
								operator: 'TEXT_CONTAINS',
								operand: { kind: 'TEXT', text: 'Ann' },
							},
						],
					},
				],
			},
		},
	});
	expect(await api.segments.create(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['segments.create'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.maildroppa.com/segments');
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Weekly updates',
		expression: {
			conditionGroups: [
				{
					conditions: [
						{
							subjectType: 'FIELD',
							fieldRef: { type: 'BUILT_IN', builtInField: 'FIRST_NAME' },
							operator: 'TEXT_CONTAINS',
							operand: { kind: 'TEXT', text: 'Ann' },
						},
					],
				},
			],
		},
	});
});

it('segments.preview sends the documented POST request', async () => {
	const fixture = { matchingCount: 1 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['segments.preview'].parse({
		body: {
			conditionGroups: [
				{
					conditions: [
						{
							subjectType: 'FIELD',
							fieldRef: { type: 'BUILT_IN', builtInField: 'FIRST_NAME' },
							operator: 'TEXT_CONTAINS',
							operand: { kind: 'TEXT', text: 'Ann' },
						},
					],
				},
			],
		},
	});
	expect(await api.segments.preview(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['segments.preview'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/segments/preview',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		conditionGroups: [
			{
				conditions: [
					{
						subjectType: 'FIELD',
						fieldRef: { type: 'BUILT_IN', builtInField: 'FIRST_NAME' },
						operator: 'TEXT_CONTAINS',
						operand: { kind: 'TEXT', text: 'Ann' },
					},
				],
			},
		],
	});
});

it('segments.update sends the documented PUT request', async () => {
	const fixture = { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['segments.update'].parse({
		segmentId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: {
			name: 'Weekly updates',
			expression: {
				conditionGroups: [
					{
						conditions: [
							{
								subjectType: 'FIELD',
								fieldRef: { type: 'BUILT_IN', builtInField: 'FIRST_NAME' },
								operator: 'TEXT_CONTAINS',
								operand: { kind: 'TEXT', text: 'Ann' },
							},
						],
					},
				],
			},
		},
	});
	expect(await api.segments.update(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['segments.update'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/segments/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Weekly updates',
		expression: {
			conditionGroups: [
				{
					conditions: [
						{
							subjectType: 'FIELD',
							fieldRef: { type: 'BUILT_IN', builtInField: 'FIRST_NAME' },
							operator: 'TEXT_CONTAINS',
							operand: { kind: 'TEXT', text: 'Ann' },
						},
					],
				},
			],
		},
	});
});

it('segments.get sends the documented GET request', async () => {
	const fixture = { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['segments.get'].parse({
		segmentId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.segments.get(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['segments.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/segments/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('segments.delete sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['segments.delete'].parse({
		segmentId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.segments.delete(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['segments.delete'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/segments/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('segments.count sends the documented GET request', async () => {
	const fixture = { subscriberCount: 1 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['segments.count'].parse({
		segmentId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.segments.count(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['segments.count'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/segments/e85fe415-70f1-4aab-84b7-387ffa301ffa/count',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.list sends the documented GET request', async () => {
	const fixture = {
		items: [],
		pageNumber: 1,
		pageSize: 1,
		totalItems: 1,
		totalPages: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['subscribers.list'].parse({
		pageNumber: 1,
		pageSize: 1,
	});
	expect(await api.subscribers.list(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ pageNumber: ['1'], pageSize: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.deleteMany sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['subscribers.deleteMany'].parse({
		body: ['e85fe415-70f1-4aab-84b7-387ffa301ffa'],
	});
	expect(await api.subscribers.deleteMany(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.deleteMany'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual([
		'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	]);
});

it('subscribers.add sends the documented POST request', async () => {
	const fixture = { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['subscribers.add'].parse({
		body: { email: 'customer@example.com' },
	});
	expect(await api.subscribers.add(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.add'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		email: 'customer@example.com',
	});
});

it('subscribers.fieldsByEmail sends the documented GET request', async () => {
	const fixture = { fields: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas[
		'subscribers.fieldsByEmail'
	].parse({ email: 'customer@example.com' });
	expect(await api.subscribers.fieldsByEmail(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.fieldsByEmail'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/by-email/customer%40example.com/field-values',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.setFieldByEmail sends the documented PUT request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas[
		'subscribers.setFieldByEmail'
	].parse({
		email: 'customer@example.com',
		fieldId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { value: { kind: 'TEXT', text: 'example' } },
	});
	expect(await api.subscribers.setFieldByEmail(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.setFieldByEmail'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/by-email/customer%40example.com/field-values/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		value: { kind: 'TEXT', text: 'example' },
	});
});

it('subscribers.clearFieldByEmail sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas[
		'subscribers.clearFieldByEmail'
	].parse({
		email: 'customer@example.com',
		fieldId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.subscribers.clearFieldByEmail(input)).toEqual(fixture);
	expect(
		maildroppaEndpointMeta['subscribers.clearFieldByEmail'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/by-email/customer%40example.com/field-values/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.count sends the documented GET request', async () => {
	const fixture = { value: 1 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['subscribers.count'].parse({});
	expect(await api.subscribers.count(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.count'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/count',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.filter sends the documented POST request', async () => {
	const fixture = {
		items: [],
		pageNumber: 1,
		pageSize: 1,
		totalItems: 1,
		totalPages: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['subscribers.filter'].parse({
		pageNumber: 1,
		pageSize: 1,
		body: {
			conditionGroups: [
				{
					conditions: [
						{
							subjectType: 'FIELD',
							fieldRef: { type: 'BUILT_IN', builtInField: 'FIRST_NAME' },
							operator: 'TEXT_CONTAINS',
							operand: { kind: 'TEXT', text: 'Ann' },
						},
					],
				},
			],
		},
	});
	expect(await api.subscribers.filter(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.filter'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/filtered',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ pageNumber: ['1'], pageSize: ['1'] });
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		conditionGroups: [
			{
				conditions: [
					{
						subjectType: 'FIELD',
						fieldRef: { type: 'BUILT_IN', builtInField: 'FIRST_NAME' },
						operator: 'TEXT_CONTAINS',
						operand: { kind: 'TEXT', text: 'Ann' },
					},
				],
			},
		],
	});
});

it('subscribers.filteredCount sends the documented POST request', async () => {
	const fixture = { value: 1 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas[
		'subscribers.filteredCount'
	].parse({
		body: {
			conditionGroups: [
				{
					conditions: [
						{
							subjectType: 'FIELD',
							fieldRef: { type: 'BUILT_IN', builtInField: 'FIRST_NAME' },
							operator: 'TEXT_CONTAINS',
							operand: { kind: 'TEXT', text: 'Ann' },
						},
					],
				},
			],
		},
	});
	expect(await api.subscribers.filteredCount(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.filteredCount'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/filtered-count',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		conditionGroups: [
			{
				conditions: [
					{
						subjectType: 'FIELD',
						fieldRef: { type: 'BUILT_IN', builtInField: 'FIRST_NAME' },
						operator: 'TEXT_CONTAINS',
						operand: { kind: 'TEXT', text: 'Ann' },
					},
				],
			},
		],
	});
});

it('subscribers.optIn sends the documented POST request', async () => {
	const fixture = { signupAttemptId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 202 }));
	const input = maildroppaEndpointInputSchemas['subscribers.optIn'].parse({
		body: { email: 'customer@example.com', consentSource: 'Signup form' },
	});
	expect(await api.subscribers.optIn(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.optIn'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/opt-in',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		email: 'customer@example.com',
		consentSource: 'Signup form',
	});
});

it('subscribers.get sends the documented GET request', async () => {
	const fixture = { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['subscribers.get'].parse({
		subscriberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.subscribers.get(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.delete sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['subscribers.delete'].parse({
		subscriberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.subscribers.delete(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.delete'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.replaceData sends the documented PUT request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['subscribers.replaceData'].parse(
		{
			subscriberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			'If-Match': '"revision-1"',
			body: {
				email: 'customer@example.com',
				firstName: 'Weekly updates',
				subscriberStatus: 'PENDING',
				fields: [
					{
						fieldId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
						value: { kind: 'TEXT', text: 'example' },
					},
				],
				tags: ['e85fe415-70f1-4aab-84b7-387ffa301ffa'],
			},
		},
	);
	expect(await api.subscribers.replaceData(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.replaceData'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/e85fe415-70f1-4aab-84b7-387ffa301ffa/data',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(new Headers(init?.headers).get('If-Match')).toBe('"revision-1"');
	expect(JSON.parse(String(init?.body))).toEqual({
		email: 'customer@example.com',
		firstName: 'Weekly updates',
		subscriberStatus: 'PENDING',
		fields: [
			{
				fieldId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
				value: { kind: 'TEXT', text: 'example' },
			},
		],
		tags: ['e85fe415-70f1-4aab-84b7-387ffa301ffa'],
	});
});

it('subscribers.getData sends the documented GET request', async () => {
	const fixture = { data: { tags: [] }, etag: '"revision-1"' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(fixture.data, { headers: { ETag: fixture.etag } }),
		);
	const input = maildroppaEndpointInputSchemas['subscribers.getData'].parse({
		subscriberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.subscribers.getData(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.getData'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/e85fe415-70f1-4aab-84b7-387ffa301ffa/data',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.updateEmail sends the documented PUT request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['subscribers.updateEmail'].parse(
		{
			subscriberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			body: { email: 'customer@example.com' },
		},
	);
	expect(await api.subscribers.updateEmail(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.updateEmail'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/e85fe415-70f1-4aab-84b7-387ffa301ffa/email',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		email: 'customer@example.com',
	});
});

it('subscribers.fields sends the documented GET request', async () => {
	const fixture = { fields: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['subscribers.fields'].parse({
		subscriberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.subscribers.fields(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.fields'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/e85fe415-70f1-4aab-84b7-387ffa301ffa/field-values',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.setField sends the documented PUT request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['subscribers.setField'].parse({
		fieldId: 'fcdd4650-7018-48b7-8d42-1fc8ab8bd379',
		subscriberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { value: { kind: 'TEXT', text: 'example' } },
	});
	expect(await api.subscribers.setField(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.setField'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/e85fe415-70f1-4aab-84b7-387ffa301ffa/field-values/fcdd4650-7018-48b7-8d42-1fc8ab8bd379',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		value: { kind: 'TEXT', text: 'example' },
	});
});

it('subscribers.clearField sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['subscribers.clearField'].parse({
		fieldId: 'fcdd4650-7018-48b7-8d42-1fc8ab8bd379',
		subscriberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.subscribers.clearField(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.clearField'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/e85fe415-70f1-4aab-84b7-387ffa301ffa/field-values/fcdd4650-7018-48b7-8d42-1fc8ab8bd379',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.updateFirstName sends the documented PUT request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas[
		'subscribers.updateFirstName'
	].parse({
		subscriberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { firstName: 'Weekly updates' },
	});
	expect(await api.subscribers.updateFirstName(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.updateFirstName'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/e85fe415-70f1-4aab-84b7-387ffa301ffa/first-name',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		firstName: 'Weekly updates',
	});
});

it('subscribers.updateStatus sends the documented PUT request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas[
		'subscribers.updateStatus'
	].parse({
		subscriberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { subscriberStatus: 'PENDING' },
	});
	expect(await api.subscribers.updateStatus(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.updateStatus'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/e85fe415-70f1-4aab-84b7-387ffa301ffa/status',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		subscriberStatus: 'PENDING',
	});
});

it('subscribers.removeTag sends the documented DELETE request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['subscribers.removeTag'].parse({
		subscriberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		tagId: 'fcdd4650-7018-48b7-8d42-1fc8ab8bd379',
	});
	expect(await api.subscribers.removeTag(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.removeTag'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/e85fe415-70f1-4aab-84b7-387ffa301ffa/tags/fcdd4650-7018-48b7-8d42-1fc8ab8bd379',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.addTag sends the documented PUT request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['subscribers.addTag'].parse({
		subscriberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		tagId: 'fcdd4650-7018-48b7-8d42-1fc8ab8bd379',
	});
	expect(await api.subscribers.addTag(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.addTag'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/e85fe415-70f1-4aab-84b7-387ffa301ffa/tags/fcdd4650-7018-48b7-8d42-1fc8ab8bd379',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.replaceTopics sends the documented PUT request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas[
		'subscribers.replaceTopics'
	].parse({
		subscriberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { topicIds: ['e85fe415-70f1-4aab-84b7-387ffa301ffa'] },
	});
	expect(await api.subscribers.replaceTopics(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.replaceTopics'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/e85fe415-70f1-4aab-84b7-387ffa301ffa/topics',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		topicIds: ['e85fe415-70f1-4aab-84b7-387ffa301ffa'],
	});
});

it('subscribers.topics sends the documented GET request', async () => {
	const fixture: never[] = [];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['subscribers.topics'].parse({
		subscriberId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.subscribers.topics(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['subscribers.topics'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/subscribers/e85fe415-70f1-4aab-84b7-387ffa301ffa/topics',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('tags.list sends the documented GET request', async () => {
	const fixture: never[] = [];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['tags.list'].parse({
		includeArchived: true,
	});
	expect(await api.tags.list(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['tags.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.maildroppa.com/tags');
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ includeArchived: ['true'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('tags.create sends the documented POST request', async () => {
	const fixture = { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['tags.create'].parse({
		body: { name: 'Weekly updates' },
	});
	expect(await api.tags.create(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['tags.create'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.maildroppa.com/tags');
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('tags.rename sends the documented PUT request', async () => {
	const fixture = { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['tags.rename'].parse({
		tagId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { name: 'Weekly updates' },
	});
	expect(await api.tags.rename(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['tags.rename'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/tags/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('tags.archive sends the documented POST request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['tags.archive'].parse({
		tagId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.tags.archive(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['tags.archive'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/tags/e85fe415-70f1-4aab-84b7-387ffa301ffa/archive',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('tags.delete sends the documented POST request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['tags.delete'].parse({
		tagId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { confirmationName: 'example' },
	});
	expect(await api.tags.delete(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['tags.delete'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/tags/e85fe415-70f1-4aab-84b7-387ffa301ffa/permanent-delete',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		confirmationName: 'example',
	});
});

it('tags.restore sends the documented POST request', async () => {
	const fixture = { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['tags.restore'].parse({
		tagId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.tags.restore(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['tags.restore'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/tags/e85fe415-70f1-4aab-84b7-387ffa301ffa/restore',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('tags.usage sends the documented GET request', async () => {
	const fixture = { tagId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['tags.usage'].parse({
		tagId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.tags.usage(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['tags.usage'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/tags/e85fe415-70f1-4aab-84b7-387ffa301ffa/usage',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('topics.list sends the documented GET request', async () => {
	const fixture = { topics: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['topics.list'].parse({
		includeArchived: true,
	});
	expect(await api.topics.list(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['topics.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.maildroppa.com/topics');
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ includeArchived: ['true'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('topics.create sends the documented POST request', async () => {
	const fixture = { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['topics.create'].parse({
		body: { label: 'Weekly updates' },
	});
	expect(await api.topics.create(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['topics.create'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.maildroppa.com/topics');
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ label: 'Weekly updates' });
});

it('topics.reorder sends the documented PUT request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['topics.reorder'].parse({
		body: { topicIds: ['e85fe415-70f1-4aab-84b7-387ffa301ffa'] },
	});
	expect(await api.topics.reorder(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['topics.reorder'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/topics/order',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		topicIds: ['e85fe415-70f1-4aab-84b7-387ffa301ffa'],
	});
});

it('topics.update sends the documented PUT request', async () => {
	const fixture = { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['topics.update'].parse({
		topicId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		body: { label: 'Weekly updates' },
	});
	expect(await api.topics.update(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['topics.update'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/topics/e85fe415-70f1-4aab-84b7-387ffa301ffa',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ label: 'Weekly updates' });
});

it('topics.archive sends the documented POST request', async () => {
	const fixture = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = maildroppaEndpointInputSchemas['topics.archive'].parse({
		topicId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.topics.archive(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['topics.archive'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/topics/e85fe415-70f1-4aab-84b7-387ffa301ffa/archive',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('topics.makeDefault sends the documented POST request', async () => {
	const fixture = { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['topics.makeDefault'].parse({
		topicId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.topics.makeDefault(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['topics.makeDefault'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/topics/e85fe415-70f1-4aab-84b7-387ffa301ffa/default',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('topics.restore sends the documented POST request', async () => {
	const fixture = { topic: { id: 'e85fe415-70f1-4aab-84b7-387ffa301ffa' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = maildroppaEndpointInputSchemas['topics.restore'].parse({
		topicId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.topics.restore(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['topics.restore'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/topics/e85fe415-70f1-4aab-84b7-387ffa301ffa/restore',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('topics.enrollExisting sends the documented POST request', async () => {
	const fixture = { status: 202 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	const input = maildroppaEndpointInputSchemas['topics.enrollExisting'].parse({
		topicId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
	});
	expect(await api.topics.enrollExisting(input)).toEqual(fixture);
	expect(maildroppaEndpointMeta['topics.enrollExisting'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.maildroppa.com/topics/e85fe415-70f1-4aab-84b7-387ffa301ffa/subscribe-existing-subscribers',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
});

it('supports unused null operands in Maildroppa expressions', () => {
	const condition = {
		subjectType: 'FIELD',
		fieldRef: { type: 'BUILT_IN', builtInField: 'FIRST_NAME' },
		operator: 'TEXT_CONTAINS',
		operand: {
			kind: 'TEXT',
			text: 'Ann',
			number: null,
			date: null,
			optionIds: [],
		},
	};
	const body = { conditionGroups: [{ conditions: [condition] }] };
	expect(
		maildroppaEndpointInputSchemas['subscribers.filter'].parse({ body }),
	).toEqual({ body });
});

it('accepts an empty enrollment stream without retrying', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('', { status: 202 }));
	expect(
		await api.topics.enrollExisting({
			topicId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
		}),
	).toEqual({ status: 202 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('keeps custom and built-in identifiers in form embeddings', async () => {
	const formId = 'e85fe415-70f1-4aab-84b7-387ffa301ffa';
	const fixture = {
		id: formId,
		inputFields: [
			{
				fieldRef: {
					type: 'CUSTOM',
					fieldId: 'fcdd4650-7018-48b7-8d42-1fc8ab8bd379',
				},
				optionValues: [],
			},
			{
				fieldRef: { type: 'BUILT_IN', builtInField: 'EMAIL' },
				optionValues: [],
			},
		],
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(fixture));
	expect(await api.forms.embedding({ formId })).toEqual(fixture);
});
it('rejects mismatched field kinds on requests and both response shapes', async () => {
	const subscriberId = 'e85fe415-70f1-4aab-84b7-387ffa301ffa';
	const fieldId = 'fcdd4650-7018-48b7-8d42-1fc8ab8bd379';
	const value = { kind: 'NUMBER', text: '5' };
	expect(
		maildroppaEndpointInputSchemas['subscribers.setField'].safeParse({
			subscriberId,
			fieldId,
			body: { value },
		}).success,
	).toBe(false);
	const fields = [{ fieldId, value }];
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ fields }))
		.mockResolvedValueOnce(
			Response.json({ fields, tags: [] }, { headers: { ETag: '"revision"' } }),
		);
	await expect(api.subscribers.fields({ subscriberId })).rejects.toThrow(
		/response/,
	);
	await expect(api.subscribers.getData({ subscriberId })).rejects.toThrow(
		/response/,
	);
});
it('narrows numeric values by their kind in each response family', async () => {
	const subscriberId = 'e85fe415-70f1-4aab-84b7-387ffa301ffa';
	const fields = [
		{
			fieldId: 'fcdd4650-7018-48b7-8d42-1fc8ab8bd379',
			value: { kind: 'NUMBER', number: 5 },
		},
	];
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ fields }))
		.mockResolvedValueOnce(
			Response.json({ fields, tags: [] }, { headers: { ETag: '"revision"' } }),
		);
	const field = (await api.subscribers.fields({ subscriberId })).fields[0]
		?.value;
	const data = (await api.subscribers.getData({ subscriberId })).data
		.fields?.[0]?.value;
	expect(field?.kind === 'NUMBER' && field.number).toBe(5);
	expect(data?.kind === 'NUMBER' && data.number).toBe(5);
});
it('keeps a new null option ID alongside existing choice IDs', async () => {
	const fieldId = 'e85fe415-70f1-4aab-84b7-387ffa301ffa';
	const body = {
		options: [
			{ id: 'fcdd4650-7018-48b7-8d42-1fc8ab8bd379' },
			{ id: null, label: 'Spring' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	await api.fields.update({ fieldId, body });
	expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual(body);
});
it('holds option removal through field updates in cautious mode', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	const app = createCorsair({
		plugins: [maildroppa({ key, permissions: { mode: 'cautious' } })],
	});
	await expect(
		app.maildroppa.api.fields.update({
			fieldId: 'e85fe415-70f1-4aab-84b7-387ffa301ffa',
			body: { removedOptionIds: ['fcdd4650-7018-48b7-8d42-1fc8ab8bd379'] },
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it.each([
	{
		subjectType: 'PURCHASES',
		fieldRef: null,
		operator: 'PURCHASED',
		operand: {
			kind: 'PURCHASE',
			purchase: { scopeKind: 'ALL_PRODUCTS', sourceId: null },
		},
	},
	{
		subjectType: 'TOPICS',
		fieldRef: null,
		operator: 'TOPIC_OPTED_OUT',
		operand: {
			kind: 'OPTIONS',
			optionIds: ['fcdd4650-7018-48b7-8d42-1fc8ab8bd379'],
		},
	},
])('preserves explicit nulls for $subjectType', (condition) => {
	const body = { conditionGroups: [{ conditions: [condition] }] };
	expect(
		maildroppaEndpointInputSchemas['subscribers.filter'].parse({ body }),
	).toEqual({ body });
});
