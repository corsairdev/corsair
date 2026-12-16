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

const form = {
	contact_type_id: 1,
	name_1: 'Example',
	user_id: 2,
	owner_id: 1,
} as const;

it.each(['create', 'update'] as const)(
	'contacts.%s preserves writable fields',
	async (action) => {
		const body = {
			...form,
			nr: '0042',
			salutation_form: 2,
			fax: '',
			url: 'https://example.org',
			skype_name: 'example',
		};
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ ...body, id: 41 }));
		if (action === 'create') await api.contacts.create(body);
		else await api.contacts.update({ ...body, contact_id: 41 });
		expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual(body);
	},
);

it('clears phone numbers and nullable contact fields without dropping values', async () => {
	const body = {
		...form,
		mail_second: '',
		phone_fixed: '',
		phone_mobile: '',
		phone_fixed_second: '',
		nr: null,
		salutation_form: null,
		fax: null,
		url: null,
		skype_name: null,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ ...body, id: 41 }));
	await api.contacts.update({ ...body, contact_id: 41 });
	expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual(body);
});

it.each(['create', 'update'] as const)(
	'relations.%s sends explicit null references',
	async (action) => {
		const body =
			action === 'create'
				? { contact_id: null, contact_sub_id: 12 }
				: { contact_id: 12, contact_sub_id: null };
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ id: 8, ...body }));
		if (action === 'create') await api.relations.create(body);
		else await api.relations.update({ ...body, contact_relation_id: 8 });
		expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual(body);
	},
);

it.each(['create', 'update'] as const)(
	'addresses.%s retains the returned description',
	async (action) => {
		const address = { id: 7, description: 'Deliveries' };
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(address));
		const args = { contact_id: 41, description: address.description };
		const result =
			action === 'create'
				? await api.addresses.create(args)
				: await api.addresses.update({ ...args, additional_address_id: 7 });
		expect(result).toEqual(address);
	},
);
