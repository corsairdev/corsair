import { createCorsair } from 'corsair/core';
import { miruEndpointMeta } from './endpoints';
import { miru } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [miru({ key, permissions: { mode: 'open' } })],
}).miru.api;

it('devices.create sends POST and enforces the write risk level', async () => {
	const fixture = {
		object: 'device',
		id: 'dvc_123',
		name: 'Sample',
		status: 'online',
	};
	const args: Parameters<typeof api.devices.create>[0] = {
		body: { name: 'Lab' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.devices.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.mirurobotics.com/beta/devices');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(miruEndpointMeta['devices.create'].riskLevel).toBe('write');
});
it('devices.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.devices.create({ body: { name: 'Lab' } })).rejects.toThrow(
		/response/,
	);
});

it('devices.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [
			{ object: 'device', id: 'dvc_123', name: 'Sample', status: 'online' },
		],
	};
	const args: Parameters<typeof api.devices.list>[0] = {
		offset: 0,
		limit: 10,
		status: ['online', 'offline'],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.devices.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/devices?offset=0&limit=10&status=online%2Coffline',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['devices.list'].riskLevel).toBe('read');
});
it('devices.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.devices.list({ offset: 0, limit: 10, status: ['online', 'offline'] }),
	).rejects.toThrow(/response/);
});

it('groups.create sends POST and enforces the write risk level', async () => {
	const fixture = {
		object: 'group',
		id: 'grp_789',
		name: 'Sample',
		parent_id: 'grp_456',
	};
	const args: Parameters<typeof api.groups.create>[0] = {
		body: { name: 'Test fleet' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.groups.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.mirurobotics.com/beta/groups');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(miruEndpointMeta['groups.create'].riskLevel).toBe('write');
});
it('groups.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.groups.create({ body: { name: 'Test fleet' } }),
	).rejects.toThrow(/response/);
});

it('groups.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [
			{ object: 'group', id: 'grp_789', name: 'Sample', parent_id: 'grp_456' },
		],
	};
	const args: Parameters<typeof api.groups.list>[0] = { offset: 0, limit: 10 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.groups.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/groups?offset=0&limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['groups.list'].riskLevel).toBe('read');
});
it('groups.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.groups.list({ offset: 0, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('calibrations.get sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'calibration',
		id: 'cal_123',
		device_id: 'dvc_123',
	};
	const args: Parameters<typeof api.calibrations.get>[0] = {
		calibration_id: 'cal_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.calibrations.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/calibrations/cal_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['calibrations.get'].riskLevel).toBe('read');
});
it('calibrations.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.calibrations.get({ calibration_id: 'cal_123' }),
	).rejects.toThrow(/response/);
});

it('calibrations.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [{ object: 'calibration', id: 'cal_123', device_id: 'dvc_123' }],
	};
	const args: Parameters<typeof api.calibrations.list>[0] = {
		offset: 0,
		limit: 10,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.calibrations.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/calibrations?offset=0&limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['calibrations.list'].riskLevel).toBe('read');
});
it('calibrations.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.calibrations.list({ offset: 0, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('configInstances.get sends GET and enforces the read risk level', async () => {
	const fixture = { object: 'config_instance', id: 'cfg_inst_123' };
	const args: Parameters<typeof api.configInstances.get>[0] = {
		config_instance_id: 'cfg_inst_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.configInstances.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/config_instances/cfg_inst_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['configInstances.get'].riskLevel).toBe('read');
});
it('configInstances.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.configInstances.get({ config_instance_id: 'cfg_inst_123' }),
	).rejects.toThrow(/response/);
});

it('configInstances.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [{ object: 'config_instance', id: 'cfg_inst_123' }],
	};
	const args: Parameters<typeof api.configInstances.list>[0] = {
		offset: 0,
		limit: 10,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.configInstances.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/config_instances?offset=0&limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['configInstances.list'].riskLevel).toBe('read');
});
it('configInstances.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.configInstances.list({ offset: 0, limit: 10 }),
	).rejects.toThrow(/response/);
});

it('configInstances.create sends POST and enforces the write risk level', async () => {
	const fixture = { object: 'config_instance', id: 'cfg_inst_123' };
	const args: Parameters<typeof api.configInstances.create>[0] = {
		body: {
			config_schema_id: 'cfg_sch_123',
			content: { format: 'json', data: '{"label":"demo"}' },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.configInstances.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/config_instances',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(miruEndpointMeta['configInstances.create'].riskLevel).toBe('write');
});
it('configInstances.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.configInstances.create({
			body: {
				config_schema_id: 'cfg_sch_123',
				content: { format: 'json', data: '{"label":"demo"}' },
			},
		}),
	).rejects.toThrow(/response/);
});

it('configSchemas.get sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'config_schema',
		id: 'cfg_sch_123',
		instance_slots: [
			{
				key: 'controller_2',
				name: 'Controller 2',
				filepath: '/var/config/controller_2.json',
				required: true,
				description: 'Motor configuration',
			},
		],
	};
	const args: Parameters<typeof api.configSchemas.get>[0] = {
		config_schema_id: 'cfg_sch_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.configSchemas.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/config_schemas/cfg_sch_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['configSchemas.get'].riskLevel).toBe('read');
});
it('configSchemas.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.configSchemas.get({ config_schema_id: 'cfg_sch_123' }),
	).rejects.toThrow(/response/);
});

it('configSchemas.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [
			{
				object: 'config_schema',
				id: 'cfg_sch_123',
				instance_slots: [
					{
						key: 'controller_2',
						name: 'Controller 2',
						filepath: '/var/config/controller_2.json',
						required: true,
						description: 'Motor configuration',
					},
				],
			},
		],
	};
	const args: Parameters<typeof api.configSchemas.list>[0] = {
		offset: 0,
		limit: 10,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.configSchemas.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/config_schemas?offset=0&limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['configSchemas.list'].riskLevel).toBe('read');
});
it('configSchemas.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.configSchemas.list({ offset: 0, limit: 10 }),
	).rejects.toThrow(/response/);
});

it('configSchemas.create sends POST and enforces the write risk level', async () => {
	const fixture = {
		object: 'config_schema',
		id: 'cfg_sch_123',
		instance_slots: [
			{
				key: 'controller_2',
				name: 'Controller 2',
				filepath: '/var/config/controller_2.json',
				required: true,
				description: 'Motor configuration',
			},
		],
	};
	const args: Parameters<typeof api.configSchemas.create>[0] = {
		body: {
			config_type_ref: { slug: 'display' },
			language: 'jsonschema',
			format: 'json',
			documents: [{ name: 'display.json', data: '{"type":"object"}' }],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.configSchemas.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/config_schemas',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(miruEndpointMeta['configSchemas.create'].riskLevel).toBe('write');
});
it('configSchemas.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.configSchemas.create({
			body: {
				config_type_ref: { slug: 'display' },
				language: 'jsonschema',
				format: 'json',
				documents: [{ name: 'display.json', data: '{"type":"object"}' }],
			},
		}),
	).rejects.toThrow(/response/);
});

it('configTypes.get sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'config_type',
		id: 'cfg_typ_123',
		name: 'Sample',
		slug: 'motion-control',
	};
	const args: Parameters<typeof api.configTypes.get>[0] = {
		config_type_id: 'cfg_typ_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.configTypes.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/config_types/cfg_typ_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['configTypes.get'].riskLevel).toBe('read');
});
it('configTypes.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.configTypes.get({ config_type_id: 'cfg_typ_123' }),
	).rejects.toThrow(/response/);
});

it('configTypes.update sends PATCH and enforces the write risk level', async () => {
	const fixture = {
		object: 'config_type',
		id: 'cfg_typ_123',
		name: 'Sample',
		slug: 'motion-control',
	};
	const args: Parameters<typeof api.configTypes.update>[0] = {
		config_type_id: 'cfg_typ_123',
		body: { name: 'Lab' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.configTypes.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/config_types/cfg_typ_123',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(miruEndpointMeta['configTypes.update'].riskLevel).toBe('write');
});
it('configTypes.update rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.configTypes.update({
			config_type_id: 'cfg_typ_123',
			body: { name: 'Lab' },
		}),
	).rejects.toThrow(/response/);
});

it('configTypes.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [
			{
				object: 'config_type',
				id: 'cfg_typ_123',
				name: 'Sample',
				slug: 'motion-control',
			},
		],
	};
	const args: Parameters<typeof api.configTypes.list>[0] = {
		offset: 0,
		limit: 10,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.configTypes.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/config_types?offset=0&limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['configTypes.list'].riskLevel).toBe('read');
});
it('configTypes.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.configTypes.list({ offset: 0, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('configTypes.create sends POST and enforces the write risk level', async () => {
	const fixture = {
		object: 'config_type',
		id: 'cfg_typ_123',
		name: 'Sample',
		slug: 'motion-control',
	};
	const args: Parameters<typeof api.configTypes.create>[0] = {
		body: { name: 'Display', slug: 'display' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.configTypes.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.mirurobotics.com/beta/config_types');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(miruEndpointMeta['configTypes.create'].riskLevel).toBe('write');
});
it('configTypes.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.configTypes.create({ body: { name: 'Display', slug: 'display' } }),
	).rejects.toThrow(/response/);
});

it('deployments.get sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'deployment',
		id: 'dpl_123',
		status: 'staged',
		target_status: 'staged',
		device_id: 'dvc_123',
		release_id: 'rls_123',
		parent_id: null,
	};
	const args: Parameters<typeof api.deployments.get>[0] = {
		deployment_id: 'dpl_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.deployments.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/deployments/dpl_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['deployments.get'].riskLevel).toBe('read');
});
it('deployments.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.deployments.get({ deployment_id: 'dpl_123' }),
	).rejects.toThrow(/response/);
});

it('deployments.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [
			{
				object: 'deployment',
				id: 'dpl_123',
				status: 'staged',
				target_status: 'staged',
				device_id: 'dvc_123',
				release_id: 'rls_123',
				parent_id: null,
			},
		],
	};
	const args: Parameters<typeof api.deployments.list>[0] = {
		offset: 0,
		limit: 10,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.deployments.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/deployments?offset=0&limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['deployments.list'].riskLevel).toBe('read');
});
it('deployments.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.deployments.list({ offset: 0, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('deployments.create sends POST and enforces the destructive risk level', async () => {
	const fixture = {
		object: 'deployment',
		id: 'dpl_123',
		status: 'staged',
		target_status: 'staged',
		device_id: 'dvc_123',
		release_id: 'rls_123',
		parent_id: null,
	};
	const args: Parameters<typeof api.deployments.create>[0] = {
		body: {
			target_status: 'staged',
			description: 'Test display',
			release_id: 'rls_123',
			parent_id: null,
			device_id: 'dvc_123',
			config_instance_ids: ['cfg_inst_123'],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.deployments.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.mirurobotics.com/beta/deployments');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(miruEndpointMeta['deployments.create'].riskLevel).toBe('destructive');
});
it('deployments.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.deployments.create({
			body: {
				target_status: 'staged',
				description: 'Test display',
				release_id: 'rls_123',
				parent_id: null,
				device_id: 'dvc_123',
				config_instance_ids: ['cfg_inst_123'],
			},
		}),
	).rejects.toThrow(/response/);
});

it('deployments.deploy sends POST and enforces the destructive risk level', async () => {
	const fixture = {
		object: 'deployment',
		id: 'dpl_123',
		status: 'staged',
		target_status: 'staged',
		device_id: 'dvc_123',
		release_id: 'rls_123',
		parent_id: null,
	};
	const args: Parameters<typeof api.deployments.deploy>[0] = {
		deployment_id: 'dpl_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.deployments.deploy(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/deployments/dpl_123/deploy',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['deployments.deploy'].riskLevel).toBe('destructive');
});
it('deployments.deploy rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.deployments.deploy({ deployment_id: 'dpl_123' }),
	).rejects.toThrow(/response/);
});

it('deployments.archive sends POST and enforces the destructive risk level', async () => {
	const fixture = {
		object: 'deployment',
		id: 'dpl_123',
		status: 'staged',
		target_status: 'staged',
		device_id: 'dvc_123',
		release_id: 'rls_123',
		parent_id: null,
	};
	const args: Parameters<typeof api.deployments.archive>[0] = {
		deployment_id: 'dpl_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.deployments.archive(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/deployments/dpl_123/archive',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['deployments.archive'].riskLevel).toBe('destructive');
});
it('deployments.archive rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.deployments.archive({ deployment_id: 'dpl_123' }),
	).rejects.toThrow(/response/);
});

it('deployments.listDrifts sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [
			{
				object: 'deployment',
				id: 'dpl_123',
				status: 'staged',
				target_status: 'staged',
				device_id: 'dvc_123',
				release_id: 'rls_123',
				parent_id: null,
			},
		],
	};
	const args: Parameters<typeof api.deployments.listDrifts>[0] = {
		deployment_id: 'dpl_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.deployments.listDrifts(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/deployments/dpl_123/drifts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['deployments.listDrifts'].riskLevel).toBe('read');
});
it('deployments.listDrifts rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.deployments.listDrifts({ deployment_id: 'dpl_123' }),
	).rejects.toThrow(/response/);
});

it('devices.get sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'device',
		id: 'dvc_123',
		name: 'Sample',
		status: 'online',
	};
	const args: Parameters<typeof api.devices.get>[0] = { device_id: 'dvc_123' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.devices.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/devices/dvc_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['devices.get'].riskLevel).toBe('read');
});
it('devices.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.devices.get({ device_id: 'dvc_123' })).rejects.toThrow(
		/response/,
	);
});

it('devices.update sends PATCH and enforces the write risk level', async () => {
	const fixture = {
		object: 'device',
		id: 'dvc_123',
		name: 'Sample',
		status: 'online',
	};
	const args: Parameters<typeof api.devices.update>[0] = {
		device_id: 'dvc_123',
		body: { name: 'Lab' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.devices.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/devices/dvc_123',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(miruEndpointMeta['devices.update'].riskLevel).toBe('write');
});
it('devices.update rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.devices.update({ device_id: 'dvc_123', body: { name: 'Lab' } }),
	).rejects.toThrow(/response/);
});

it('devices.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { object: 'device', id: 'dvc_123', deleted: true };
	const args: Parameters<typeof api.devices.delete>[0] = {
		device_id: 'dvc_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.devices.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/devices/dvc_123',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['devices.delete'].riskLevel).toBe('destructive');
});
it('devices.delete rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.devices.delete({ device_id: 'dvc_123' })).rejects.toThrow(
		/response/,
	);
});

it('devices.ping sends POST and enforces the write risk level', async () => {
	const fixture = { code: 'success', round_trip_nanos: 3000 };
	const args: Parameters<typeof api.devices.ping>[0] = {
		device_id: 'dvc_123',
		body: { timeout_nanos: 1000000000 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.devices.ping(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/devices/dvc_123/ping',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(miruEndpointMeta['devices.ping'].riskLevel).toBe('write');
});
it('devices.ping rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.devices.ping({
			device_id: 'dvc_123',
			body: { timeout_nanos: 1000000000 },
		}),
	).rejects.toThrow(/response/);
});

it('devices.archive sends POST and enforces the destructive risk level', async () => {
	const fixture = {
		object: 'device',
		id: 'dvc_123',
		name: 'Sample',
		status: 'online',
	};
	const args: Parameters<typeof api.devices.archive>[0] = {
		device_id: 'dvc_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.devices.archive(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/devices/dvc_123/archive',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['devices.archive'].riskLevel).toBe('destructive');
});
it('devices.archive rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.devices.archive({ device_id: 'dvc_123' })).rejects.toThrow(
		/response/,
	);
});

it('fileRules.get sends GET and enforces the read risk level', async () => {
	const fixture = { object: 'file_rule', id: 'file_rule_123', name: 'Sample' };
	const args: Parameters<typeof api.fileRules.get>[0] = {
		file_rule_id: 'file_rule_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.fileRules.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/file_rules/file_rule_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['fileRules.get'].riskLevel).toBe('read');
});
it('fileRules.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.fileRules.get({ file_rule_id: 'file_rule_123' }),
	).rejects.toThrow(/response/);
});

it('fileRules.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [{ object: 'file_rule', id: 'file_rule_123', name: 'Sample' }],
	};
	const args: Parameters<typeof api.fileRules.list>[0] = {
		offset: 0,
		limit: 10,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.fileRules.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/file_rules?offset=0&limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['fileRules.list'].riskLevel).toBe('read');
});
it('fileRules.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.fileRules.list({ offset: 0, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('gitCommits.get sends GET and enforces the read risk level', async () => {
	const fixture = { object: 'git_commit', id: 'git_commit_123' };
	const args: Parameters<typeof api.gitCommits.get>[0] = {
		git_commit_id: 'git_commit_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.gitCommits.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/git_commits/git_commit_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['gitCommits.get'].riskLevel).toBe('read');
});
it('gitCommits.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.gitCommits.get({ git_commit_id: 'git_commit_123' }),
	).rejects.toThrow(/response/);
});

it('gitCommits.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [{ object: 'git_commit', id: 'git_commit_123' }],
	};
	const args: Parameters<typeof api.gitCommits.list>[0] = {
		offset: 0,
		limit: 10,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.gitCommits.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/git_commits?offset=0&limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['gitCommits.list'].riskLevel).toBe('read');
});
it('gitCommits.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.gitCommits.list({ offset: 0, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('gitCommits.create sends POST and enforces the write risk level', async () => {
	const fixture = { object: 'git_commit', id: 'git_commit_123' };
	const args: Parameters<typeof api.gitCommits.create>[0] = {
		body: {
			sha: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
			message: 'Change display label',
			origin: 'https://example.org/team/display.git',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.gitCommits.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.mirurobotics.com/beta/git_commits');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(miruEndpointMeta['gitCommits.create'].riskLevel).toBe('write');
});
it('gitCommits.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.gitCommits.create({
			body: {
				sha: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
				message: 'Change display label',
				origin: 'https://example.org/team/display.git',
			},
		}),
	).rejects.toThrow(/response/);
});

it('groups.get sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'group',
		id: 'grp_789',
		name: 'Sample',
		parent_id: 'grp_456',
	};
	const args: Parameters<typeof api.groups.get>[0] = { group_id: 'grp_123' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.groups.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/groups/grp_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['groups.get'].riskLevel).toBe('read');
});
it('groups.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.groups.get({ group_id: 'grp_123' })).rejects.toThrow(
		/response/,
	);
});

it('groups.update sends PATCH and enforces the write risk level', async () => {
	const fixture = {
		object: 'group',
		id: 'grp_789',
		name: 'Sample',
		parent_id: 'grp_456',
	};
	const args: Parameters<typeof api.groups.update>[0] = {
		group_id: 'grp_123',
		body: { name: 'Lab' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.groups.update(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/groups/grp_123',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(miruEndpointMeta['groups.update'].riskLevel).toBe('write');
});
it('groups.update rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.groups.update({ group_id: 'grp_123', body: { name: 'Lab' } }),
	).rejects.toThrow(/response/);
});

it('groups.move sends POST and enforces the write risk level', async () => {
	const fixture = {
		object: 'group',
		id: 'grp_789',
		name: 'Sample',
		parent_id: 'grp_456',
	};
	const args: Parameters<typeof api.groups.move>[0] = {
		group_id: 'grp_123',
		body: { parent_id: null },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.groups.move(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/groups/grp_123/move',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(miruEndpointMeta['groups.move'].riskLevel).toBe('write');
});
it('groups.move rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.groups.move({ group_id: 'grp_123', body: { parent_id: null } }),
	).rejects.toThrow(/response/);
});

it('principal.getSelf sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'principal',
		id: 'api_key_123',
		name: 'Sample',
		type: 'api_key',
	};
	const args: Parameters<typeof api.principal.getSelf>[0] = {};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.principal.getSelf(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.mirurobotics.com/beta/principal');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['principal.getSelf'].riskLevel).toBe('read');
});
it('principal.getSelf rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.principal.getSelf({})).rejects.toThrow(/response/);
});

it('releases.get sends GET and enforces the read risk level', async () => {
	const fixture = { object: 'release', id: 'rls_123', version: 'v1.0.0' };
	const args: Parameters<typeof api.releases.get>[0] = {
		release_id: 'rls_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.releases.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/releases/rls_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['releases.get'].riskLevel).toBe('read');
});
it('releases.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.releases.get({ release_id: 'rls_123' })).rejects.toThrow(
		/response/,
	);
});

it('releases.delete sends DELETE and enforces the destructive risk level', async () => {
	const fixture = { object: 'release', id: 'rls_123', deleted: true };
	const args: Parameters<typeof api.releases.delete>[0] = {
		release_id: 'rls_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.releases.delete(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/releases/rls_123',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['releases.delete'].riskLevel).toBe('destructive');
});
it('releases.delete rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.releases.delete({ release_id: 'rls_123' })).rejects.toThrow(
		/response/,
	);
});

it('releases.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [{ object: 'release', id: 'rls_123', version: 'v1.0.0' }],
	};
	const args: Parameters<typeof api.releases.list>[0] = {
		offset: 0,
		limit: 10,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.releases.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/releases?offset=0&limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['releases.list'].riskLevel).toBe('read');
});
it('releases.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.releases.list({ offset: 0, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('releases.create sends POST and enforces the write risk level', async () => {
	const fixture = { object: 'release', id: 'rls_123', version: 'v1.0.0' };
	const args: Parameters<typeof api.releases.create>[0] = {
		body: { version: 'v1.0.0', config_schema_ids: ['cfg_sch_123'] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.releases.create(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.mirurobotics.com/beta/releases');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
	expect(miruEndpointMeta['releases.create'].riskLevel).toBe('write');
});
it('releases.create rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.releases.create({
			body: { version: 'v1.0.0', config_schema_ids: ['cfg_sch_123'] },
		}),
	).rejects.toThrow(/response/);
});

it('releases.archive sends POST and enforces the destructive risk level', async () => {
	const fixture = { object: 'release', id: 'rls_123', version: 'v1.0.0' };
	const args: Parameters<typeof api.releases.archive>[0] = {
		release_id: 'rls_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.releases.archive(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/releases/rls_123/archive',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['releases.archive'].riskLevel).toBe('destructive');
});
it('releases.archive rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.releases.archive({ release_id: 'rls_123' })).rejects.toThrow(
		/response/,
	);
});

it('releases.unarchive sends POST and enforces the write risk level', async () => {
	const fixture = { object: 'release', id: 'rls_123', version: 'v1.0.0' };
	const args: Parameters<typeof api.releases.unarchive>[0] = {
		release_id: 'rls_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.releases.unarchive(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/releases/rls_123/unarchive',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['releases.unarchive'].riskLevel).toBe('write');
});
it('releases.unarchive rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.releases.unarchive({ release_id: 'rls_123' }),
	).rejects.toThrow(/response/);
});

it('uploadCollections.get sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'upload_collection',
		id: 'upl_col_123',
		name: 'Sample',
		slug: 'robot-logs',
	};
	const args: Parameters<typeof api.uploadCollections.get>[0] = {
		upload_collection_id: 'upl_col_123',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.uploadCollections.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/upload_collections/upl_col_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['uploadCollections.get'].riskLevel).toBe('read');
});
it('uploadCollections.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.uploadCollections.get({ upload_collection_id: 'upl_col_123' }),
	).rejects.toThrow(/response/);
});

it('uploadCollections.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [
			{
				object: 'upload_collection',
				id: 'upl_col_123',
				name: 'Sample',
				slug: 'robot-logs',
			},
		],
	};
	const args: Parameters<typeof api.uploadCollections.list>[0] = {
		offset: 0,
		limit: 10,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.uploadCollections.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/upload_collections?offset=0&limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['uploadCollections.list'].riskLevel).toBe('read');
});
it('uploadCollections.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.uploadCollections.list({ offset: 0, limit: 10 }),
	).rejects.toThrow(/response/);
});

it('uploads.get sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'upload',
		id: 'upl_123',
		device_id: 'dvc_123',
		status: 'uploaded',
		release_id: 'rls_123',
	};
	const args: Parameters<typeof api.uploads.get>[0] = { upload_id: 'upl_123' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.uploads.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/uploads/upl_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['uploads.get'].riskLevel).toBe('read');
});
it('uploads.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.uploads.get({ upload_id: 'upl_123' })).rejects.toThrow(
		/response/,
	);
});

it('uploads.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [
			{
				object: 'upload',
				id: 'upl_123',
				device_id: 'dvc_123',
				status: 'uploaded',
				release_id: 'rls_123',
			},
		],
	};
	const args: Parameters<typeof api.uploads.list>[0] = { offset: 0, limit: 10 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.uploads.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/uploads?offset=0&limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['uploads.list'].riskLevel).toBe('read');
});
it('uploads.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.uploads.list({ offset: 0, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('users.get sends GET and enforces the read risk level', async () => {
	const fixture = { object: 'user', id: 'usr_123', status: 'active' };
	const args: Parameters<typeof api.users.get>[0] = { user_id: 'usr_123' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.users.get(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/users/usr_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['users.get'].riskLevel).toBe('read');
});
it('users.get rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.users.get({ user_id: 'usr_123' })).rejects.toThrow(
		/response/,
	);
});

it('users.list sends GET and enforces the read risk level', async () => {
	const fixture = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [{ object: 'user', id: 'usr_123', status: 'active' }],
	};
	const args: Parameters<typeof api.users.list>[0] = { offset: 0, limit: 10 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	expect(await api.users.list(args)).toEqual(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.mirurobotics.com/beta/users?offset=0&limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-Key')).toBe(key);
	expect(headers.get('Miru-Version')).toBe('2026-11-16.lassen');
	expect(init?.body).toBeUndefined();
	expect(miruEndpointMeta['users.list'].riskLevel).toBe('read');
});
it('users.list rejects malformed success data', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.users.list({ offset: 0, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('blocks mutations in readonly mode before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [miru({ key, permissions: { mode: 'readonly' } })],
	}).miru.api;
	await expect(
		readonly.groups.create({ body: { name: 'Test fleet' } }),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected fields without sending requests', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.groups.create>[0] = {
		body: { name: 'Test fleet' },
	};
	const bad = { ...valid, unexpected: true };
	await expect(api.groups.create(bad)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('does not replay an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.groups.create({ body: { name: 'Test fleet' } }),
	).rejects.toMatchObject({ status: 503 });
	await expect(
		api.groups.create({ body: { name: 'Test fleet' } }),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});
it('retries temporary throttling using Retry-After', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(
			Response.json({
				object: 'list',
				limit: 10,
				offset: 0,
				has_more: false,
				data: [
					{ object: 'device', id: 'dvc_123', name: 'Sample', status: 'online' },
				],
			}),
		);
	await expect(
		api.devices.list({ offset: 0, limit: 10, status: ['online', 'offline'] }),
	).resolves.toEqual({
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: false,
		data: [
			{ object: 'device', id: 'dvc_123', name: 'Sample', status: 'online' },
		],
	});
	expect(wire).toHaveBeenCalledTimes(2);
});

it('rejects path traversal, excessive timeouts and ambiguous filter separators', async () => {
	await expect(api.devices.get({ device_id: '..' })).rejects.toThrow(/Invalid/);
	await expect(
		api.devices.ping({
			device_id: 'dvc_1',
			body: { timeout_nanos: 10000000001 },
		}),
	).rejects.toThrow(/Invalid/);
	await expect(api.devices.list({ name: ['A,B'] })).rejects.toThrow(/Invalid/);
});
it('carries an empty parent check without retrying a conflict', async () => {
	const w = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 409 }));
	await expect(
		api.deployments.create({
			body: {
				target_status: 'staged',
				release_id: 'rls_1',
				description: 'Test',
				device_id: 'dvc_1',
				parent_id: null,
				config_instance_ids: [],
			},
		}),
	).rejects.toMatchObject({ status: 409 });
	expect(w).toHaveBeenCalledTimes(1);
	expect(JSON.parse(String(w.mock.calls[0]?.[1]?.body))).toHaveProperty(
		'parent_id',
		null,
	);
});

it('rejects an escaped quota error without retrying or exposing the body', async () => {
	const body = String.raw`{"error":{"message":"\u004donthly \u0071uota exceeded private-account"}}`;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(body, { status: 429, headers: { 'Retry-After': '0' } }),
		);
	const result = api.groups.create({ body: { name: 'Test fleet' } });
	await expect(result).rejects.toMatchObject({ status: 429, retryAfter: 0 });
	await expect(result).rejects.not.toThrow(/private-account/);
	expect(wire).toHaveBeenCalledTimes(1);
});

it('rejects invalid UTF-8 but accepts an encoded replacement character', async () => {
	const name = '�';
	const device = { object: 'device', id: 'dvc_123', name };
	const bytes = Buffer.from(JSON.stringify(device));
	bytes[bytes.indexOf(name)] = 255;
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(bytes))
		.mockResolvedValueOnce(Response.json(device));
	await expect(api.devices.get({ device_id: device.id })).rejects.toThrow(
		/response/,
	);
	await expect(api.devices.get({ device_id: device.id })).resolves.toEqual(
		device,
	);
});
it('retains slot metadata without exposing raw schema documents', async () => {
	const schema = {
		object: 'config_schema',
		id: 'cfg_sch_123',
		instance_slots: [
			{
				key: 'default',
				name: 'Default',
				filepath: '/srv/config.yaml',
				required: false,
			},
		],
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ ...schema, content: 'private' }));
	await expect(
		api.configSchemas.get({ config_schema_id: schema.id }),
	).resolves.toEqual(schema);
});
it('preserves the drift envelope without accepting unsupported pagination inputs', async () => {
	const response = {
		object: 'list',
		limit: 10,
		offset: 0,
		has_more: true,
		data: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	const args = { deployment_id: 'dpl_123' };
	await expect(api.deployments.listDrifts(args)).resolves.toEqual(response);
	const unsupported = { ...args, offset: 10 };
	await expect(api.deployments.listDrifts(unsupported)).rejects.toThrow(
		/input/,
	);
	expect(wire).toHaveBeenCalledTimes(1);
});

it.each(['get', 'list'] as const)(
	'configSchemas.%s accepts an empty slot name and strips extra slot fields',
	async (method) => {
		const slot = {
			key: 'default',
			name: '',
			filepath: '/srv/config.yaml',
			required: false,
		};
		const schema = {
			object: 'config_schema',
			id: 'cfg_sch_123',
			instance_slots: [slot],
		};
		const fromWire = {
			...schema,
			instance_slots: [{ ...slot, content: 'private' }],
		};
		const page = { object: 'list', limit: 10, offset: 0, has_more: false };
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					method === 'get' ? fromWire : { ...page, data: [fromWire] },
				),
			);
		if (method === 'get') {
			await expect(
				api.configSchemas.get({ config_schema_id: schema.id }),
			).resolves.toEqual(schema);
		} else {
			await expect(
				api.configSchemas.list({ limit: 10, offset: 0 }),
			).resolves.toEqual({ ...page, data: [schema] });
		}
	},
);
it('configSchemas.create still requires a nonempty slot name', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.configSchemas.create({
			body: {
				config_type_ref: { slug: 'display' },
				language: 'jsonschema',
				format: 'json',
				documents: [{ name: 'display.json', data: '{}' }],
				instance_slots: [
					{
						key: 'default',
						name: '',
						filepath: '/srv/config.yaml',
						required: false,
					},
				],
			},
		}),
	).rejects.toThrow(/input/);
	expect(wire).not.toHaveBeenCalled();
});
