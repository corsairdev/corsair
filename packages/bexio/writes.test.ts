import { createCorsair } from 'corsair/core';
import { bexioEndpointMeta } from './endpoints';
import { bexio } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [bexio({ key, permissions: { mode: 'open' } })],
}).bexio.api;

it('contacts.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 41,
			contact_type_id: 1,
			name_1: 'Example',
			owner_id: 1,
			user_id: 2,
		}),
	);
	expect(
		await api.contacts.create({
			contact_type_id: 1,
			name_1: 'Example',
			owner_id: 1,
			user_id: 2,
		}),
	).toEqual({
		id: 41,
		contact_type_id: 1,
		name_1: 'Example',
		owner_id: 1,
		user_id: 2,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.bexio.com/2.0/contact');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		contact_type_id: 1,
		name_1: 'Example',
		owner_id: 1,
		user_id: 2,
	});
	expect(bexioEndpointMeta['contacts.create'].riskLevel).toBe('write');
});

it('contacts.update sends the validated POST and enforces the write risk level', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 41,
			contact_type_id: 1,
			name_1: 'Example',
			owner_id: 1,
			user_id: 2,
		}),
	);
	expect(
		await api.contacts.update({
			contact_type_id: 1,
			name_1: 'Example',
			owner_id: 1,
			user_id: 2,
			contact_id: 41,
		}),
	).toEqual({
		id: 41,
		contact_type_id: 1,
		name_1: 'Example',
		owner_id: 1,
		user_id: 2,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.bexio.com/2.0/contact/41');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		contact_type_id: 1,
		name_1: 'Example',
		owner_id: 1,
		user_id: 2,
	});
	expect(bexioEndpointMeta['contacts.update'].riskLevel).toBe('write');
});

it('contacts.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true }));
	expect(await api.contacts.delete({ contact_id: 41 })).toEqual({
		success: true,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.bexio.com/2.0/contact/41');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(bexioEndpointMeta['contacts.delete'].riskLevel).toBe('destructive');
});

it('addresses.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: 41, name: 'Branch', city: 'Bern' }),
		);
	expect(
		await api.addresses.create({
			contact_id: 41,
			name: 'Branch',
			city: 'Bern',
		}),
	).toEqual({ id: 41, name: 'Branch', city: 'Bern' });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.bexio.com/2.0/contact/41/additional_address',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Branch',
		city: 'Bern',
	});
	expect(bexioEndpointMeta['addresses.create'].riskLevel).toBe('write');
});

it('addresses.update sends the validated POST and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: 41, name: 'Branch', city: 'Bern' }),
		);
	expect(
		await api.addresses.update({
			contact_id: 41,
			name: 'Branch',
			city: 'Bern',
			additional_address_id: 41,
		}),
	).toEqual({ id: 41, name: 'Branch', city: 'Bern' });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.bexio.com/2.0/contact/41/additional_address/41',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Branch',
		city: 'Bern',
	});
	expect(bexioEndpointMeta['addresses.update'].riskLevel).toBe('write');
});

it('addresses.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true }));
	expect(
		await api.addresses.delete({ contact_id: 41, additional_address_id: 41 }),
	).toEqual({ success: true });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://api.bexio.com/2.0/contact/41/additional_address/41',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(bexioEndpointMeta['addresses.delete'].riskLevel).toBe('destructive');
});

it('relations.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: 41, contact_id: 12, contact_sub_id: 13 }),
		);
	expect(
		await api.relations.create({ contact_id: 12, contact_sub_id: 13 }),
	).toEqual({ id: 41, contact_id: 12, contact_sub_id: 13 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.bexio.com/2.0/contact_relation');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		contact_id: 12,
		contact_sub_id: 13,
	});
	expect(bexioEndpointMeta['relations.create'].riskLevel).toBe('write');
});

it('relations.update sends the validated POST and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id: 41, contact_id: 12, contact_sub_id: 13 }),
		);
	expect(
		await api.relations.update({
			contact_id: 12,
			contact_sub_id: 13,
			contact_relation_id: 41,
		}),
	).toEqual({ id: 41, contact_id: 12, contact_sub_id: 13 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.bexio.com/2.0/contact_relation/41');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		contact_id: 12,
		contact_sub_id: 13,
	});
	expect(bexioEndpointMeta['relations.update'].riskLevel).toBe('write');
});

it('relations.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true }));
	expect(await api.relations.delete({ contact_relation_id: 41 })).toEqual({
		success: true,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.bexio.com/2.0/contact_relation/41');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(bexioEndpointMeta['relations.delete'].riskLevel).toBe('destructive');
});

it('contacts.restore sends the validated PATCH and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true }));
	expect(await api.contacts.restore({ contact_id: 41 })).toEqual({
		success: true,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.bexio.com/2.0/contact/41/restore');
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(bexioEndpointMeta['contacts.restore'].riskLevel).toBe('write');
});

it('blocks writes before transport in readonly mode', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [bexio({ key, permissions: { mode: 'readonly' } })],
	}).bexio.api;
	await expect(
		readonly.contacts.create({
			contact_type_id: 1,
			name_1: 'Example',
			owner_id: 1,
			user_id: 2,
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const args = {
		...({
			contact_type_id: 1,
			name_1: 'Example',
			owner_id: 1,
			user_id: 2,
		} as const),
		unexpectedField: true,
	};
	await expect(api.contacts.create(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a malformed success and never replays an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.contacts.create({
			contact_type_id: 1,
			name_1: 'Example',
			owner_id: 1,
			user_id: 2,
		}),
	).rejects.toThrow(/response/);
	await expect(
		api.contacts.create({
			contact_type_id: 1,
			name_1: 'Example',
			owner_id: 1,
			user_id: 2,
		}),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});
