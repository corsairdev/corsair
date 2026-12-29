import { createCorsair } from 'corsair/core';
import { mittiEndpointMeta } from './endpoints';
import { mitti } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [mitti({ key, permissions: { mode: 'open' } })],
}).mitti.api;

it('assets.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 'asset_42' }));
	expect(
		await api.assets.create({
			code: 'PUMP-42',
			type_id: 'type_pump',
			site: 'site_main',
			status_option_ids: ['status_ready'],
			fields: [{ field_id: 'field_1', string_value: 'Line 1' }],
		}),
	).toEqual({ id: 'asset_42' });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.mitti.com/assets/v1/assets');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		code: 'PUMP-42',
		type_id: 'type_pump',
		site: 'site_main',
		status_option_ids: ['status_ready'],
		fields: [{ field_id: 'field_1', string_value: 'Line 1' }],
	});
	expect(mittiEndpointMeta['assets.create'].riskLevel).toBe('write');
});

it('assets.updateFields sends the validated PATCH and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ asset: { id: 'asset_42', code: 'PUMP-42' } }),
		);
	expect(
		await api.assets.updateFields({
			asset_id: 'asset_42',
			fields: [
				{ field_id: 'field_1', string_value: 'Line 2' },
				{ field_id: 'field_2', timestamp_value: '2026-01-08T12:00:00Z' },
				{
					field_id: 'field_3',
					money_value: { currency_code: 'USD', units: '42', nanos: 500000000 },
				},
			],
		}),
	).toEqual({ asset: { id: 'asset_42', code: 'PUMP-42' } });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mitti.com/assets/v1/assets/asset_42/fields',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		fields: [
			{ field_id: 'field_1', string_value: 'Line 2' },
			{ field_id: 'field_2', timestamp_value: '2026-01-08T12:00:00Z' },
			{
				field_id: 'field_3',
				money_value: { currency_code: 'USD', units: '42', nanos: 500000000 },
			},
		],
	});
	expect(mittiEndpointMeta['assets.updateFields'].riskLevel).toBe('write');
});

it('assets.archive sends the validated PATCH and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: 'asset_42', operation_id: 'op_42' }),
		);
	expect(await api.assets.archive({ id: 'asset_42' })).toEqual({
		id: 'asset_42',
		operation_id: 'op_42',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mitti.com/assets/v1/assets/asset_42/archive',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({});
	expect(mittiEndpointMeta['assets.archive'].riskLevel).toBe('write');
});

it('assets.restore sends the validated DELETE and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 'asset_42' }));
	expect(await api.assets.restore({ id: 'asset_42' })).toEqual({
		id: 'asset_42',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mitti.com/assets/v1/assets/asset_42/archive',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(mittiEndpointMeta['assets.restore'].riskLevel).toBe('write');
});

it('assets.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 'asset_42' }));
	expect(await api.assets.delete({ id: 'asset_42' })).toEqual({
		id: 'asset_42',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mitti.com/assets/v1/assets/asset_42',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(mittiEndpointMeta['assets.delete'].riskLevel).toBe('destructive');
});

it('blocks writes before transport in readonly mode', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [mitti({ key, permissions: { mode: 'readonly' } })],
	}).mitti.api;
	await expect(
		readonly.assets.create({
			code: 'PUMP-42',
			type_id: 'type_pump',
			site: 'site_main',
			status_option_ids: ['status_ready'],
			fields: [{ field_id: 'field_1', string_value: 'Line 1' }],
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.assets.create>[0] = {
		code: 'PUMP-42',
		type_id: 'type_pump',
		site: 'site_main',
		status_option_ids: ['status_ready'],
		fields: [{ field_id: 'field_1', string_value: 'Line 1' }],
	};
	const args = { ...valid, unexpectedField: true };
	await expect(api.assets.create(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a malformed success and never replays an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.assets.create({
			code: 'PUMP-42',
			type_id: 'type_pump',
			site: 'site_main',
			status_option_ids: ['status_ready'],
			fields: [{ field_id: 'field_1', string_value: 'Line 1' }],
		}),
	).rejects.toThrow(/response/);
	await expect(
		api.assets.create({
			code: 'PUMP-42',
			type_id: 'type_pump',
			site: 'site_main',
			status_option_ids: ['status_ready'],
			fields: [{ field_id: 'field_1', string_value: 'Line 1' }],
		}),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('rejects conflicting values, duplicate fields and inconsistent monetary signs before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const field = { field_id: 'field_1', string_value: 'Line 1' };
	await expect(
		api.assets.updateFields({ asset_id: 'asset_42', fields: [field, field] }),
	).rejects.toThrow(/Invalid/);
	await expect(
		api.assets.updateFields({
			asset_id: 'asset_42',
			fields: [{ ...field, timestamp_value: '2026-01-08T12:00:00Z' }],
		}),
	).rejects.toThrow(/Invalid/);
	await expect(
		api.assets.updateFields({
			asset_id: 'asset_42',
			fields: [
				{
					field_id: 'field_3',
					money_value: { currency_code: 'USD', units: '-3', nanos: 1 },
				},
			],
		}),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects multiple initial status options before creating an asset', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.assets.create({
			code: 'PUMP-42',
			type_id: 'type_pump',
			status_option_ids: ['option_a', 'option_b'],
		}),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
