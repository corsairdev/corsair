import { createCorsair } from 'corsair/core';
import { diditEndpointMeta } from './endpoints';
import { didit } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [didit({ key, permissions: { mode: 'open' } })],
}).didit.api;
it('sessions.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ count: 0, results: [], next: null, previous: null }),
		);
	expect(await api.sessions.list({ limit: 10, offset: 0 })).toEqual({
		count: 0,
		results: [],
		next: null,
		previous: null,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/sessions/?limit=10&offset=0',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['sessions.list'].riskLevel).toBe('read');
});
it('sessions.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.sessions.list({ limit: 10, offset: 0 })).rejects.toThrow(
		/response/,
	);
});
it('sessions.create sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			session_id: 'aa000000-0000-4000-9000-000000000001',
			status: 'Not Started',
			url: 'https://example.org/verify',
		}),
	);
	expect(
		await api.sessions.create({
			workflow_id: 'aa000000-0000-4000-9000-000000000001',
			vendor_data: 'customer-1',
		}),
	).toEqual({
		session_id: 'aa000000-0000-4000-9000-000000000001',
		status: 'Not Started',
		url: 'https://example.org/verify',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://verification.didit.me/v3/session/');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		workflow_id: 'aa000000-0000-4000-9000-000000000001',
		vendor_data: 'customer-1',
	});
	expect(diditEndpointMeta['sessions.create'].riskLevel).toBe('destructive');
});
it('sessions.create rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.sessions.create({
			workflow_id: 'aa000000-0000-4000-9000-000000000001',
			vendor_data: 'customer-1',
		}),
	).rejects.toThrow(/response/);
});
it('sessions.get sends GET with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			session_id: 'aa000000-0000-4000-9000-000000000001',
			status: 'Approved',
			id_verifications: [],
		}),
	);
	expect(
		await api.sessions.get({
			sessionId: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		session_id: 'aa000000-0000-4000-9000-000000000001',
		status: 'Approved',
		id_verifications: [],
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/session/aa000000-0000-4000-9000-000000000001/decision/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['sessions.get'].riskLevel).toBe('read');
});
it('sessions.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.sessions.get({ sessionId: 'aa000000-0000-4000-9000-000000000001' }),
	).rejects.toThrow(/response/);
});
it('sessions.updateStatus sends PATCH with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ session_id: 'aa000000-0000-4000-9000-000000000001' }),
		);
	expect(
		await api.sessions.updateStatus({
			new_status: 'Approved',
			comment: 'Reviewed',
			sessionId: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ session_id: 'aa000000-0000-4000-9000-000000000001' });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/session/aa000000-0000-4000-9000-000000000001/update-status/',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		new_status: 'Approved',
		comment: 'Reviewed',
	});
	expect(diditEndpointMeta['sessions.updateStatus'].riskLevel).toBe(
		'destructive',
	);
});
it('sessions.updateStatus rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.sessions.updateStatus({
			new_status: 'Approved',
			comment: 'Reviewed',
			sessionId: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('sessions.delete sends DELETE with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ session_id: 'aa000000-0000-4000-9000-000000000001' }),
		);
	expect(
		await api.sessions.delete({
			retain_face_embeddings: false,
			sessionId: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ session_id: 'aa000000-0000-4000-9000-000000000001' });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/session/aa000000-0000-4000-9000-000000000001/delete/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		retain_face_embeddings: false,
	});
	expect(diditEndpointMeta['sessions.delete'].riskLevel).toBe('destructive');
});
it('sessions.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.sessions.delete({
			retain_face_embeddings: false,
			sessionId: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('billing.balance sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ balance: '0.00', auto_refill_enabled: false }),
		);
	expect(await api.billing.balance({})).toEqual({
		balance: '0.00',
		auto_refill_enabled: false,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/billing/balance/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['billing.balance'].riskLevel).toBe('read');
});
it('billing.balance rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.billing.balance({})).rejects.toThrow(/response/);
});
it('users.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ count: 0, results: [], next: null, previous: null }),
		);
	expect(await api.users.list({ limit: 10 })).toEqual({
		count: 0,
		results: [],
		next: null,
		previous: null,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/users/?limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['users.list'].riskLevel).toBe('read');
});
it('users.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.users.list({ limit: 10 })).rejects.toThrow(/response/);
});
it('users.get sends GET with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
			status: 'ACTIVE',
			vendor_data: 'customer-1',
		}),
	);
	expect(await api.users.get({ vendor_data: 'customer-1' })).toEqual({
		didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
		status: 'ACTIVE',
		vendor_data: 'customer-1',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/users/customer-1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['users.get'].riskLevel).toBe('read');
});
it('users.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.users.get({ vendor_data: 'customer-1' })).rejects.toThrow(
		/response/,
	);
});
it('users.create sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
			status: 'ACTIVE',
			vendor_data: 'customer-1',
		}),
	);
	expect(
		await api.users.create({
			vendor_data: 'customer-1',
			display_name: 'Sample',
		}),
	).toEqual({
		didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
		status: 'ACTIVE',
		vendor_data: 'customer-1',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://verification.didit.me/v3/users/create/');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		vendor_data: 'customer-1',
		display_name: 'Sample',
	});
	expect(diditEndpointMeta['users.create'].riskLevel).toBe('destructive');
});
it('users.create rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.users.create({ vendor_data: 'customer-1', display_name: 'Sample' }),
	).rejects.toThrow(/response/);
});
it('users.update sends PATCH with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
			status: 'ACTIVE',
			vendor_data: 'customer-1',
		}),
	);
	expect(
		await api.users.update({
			vendor_data: 'customer-1',
			display_name: 'Updated',
		}),
	).toEqual({
		didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
		status: 'ACTIVE',
		vendor_data: 'customer-1',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/users/customer-1/',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ display_name: 'Updated' });
	expect(diditEndpointMeta['users.update'].riskLevel).toBe('destructive');
});
it('users.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.users.update({ vendor_data: 'customer-1', display_name: 'Updated' }),
	).rejects.toThrow(/response/);
});
it('users.changeStatus sends PATCH with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
			status: 'ACTIVE',
			vendor_data: 'customer-1',
		}),
	);
	expect(
		await api.users.changeStatus({
			vendor_data: 'customer-1',
			status: 'ACTIVE',
		}),
	).toEqual({
		didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
		status: 'ACTIVE',
		vendor_data: 'customer-1',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/users/customer-1/update-status/',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ status: 'ACTIVE' });
	expect(diditEndpointMeta['users.changeStatus'].riskLevel).toBe('destructive');
});
it('users.changeStatus rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.users.changeStatus({ vendor_data: 'customer-1', status: 'ACTIVE' }),
	).rejects.toThrow(/response/);
});
it('users.delete sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			deleted: 1,
			deleted_verifications: 0,
			deleted_transactions: 0,
			retained_face_templates: [],
		}),
	);
	expect(await api.users.delete({ vendor_data_list: ['customer-1'] })).toEqual({
		deleted: 1,
		deleted_verifications: 0,
		deleted_transactions: 0,
		retained_face_templates: [],
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://verification.didit.me/v3/users/delete/');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		vendor_data_list: ['customer-1'],
	});
	expect(diditEndpointMeta['users.delete'].riskLevel).toBe('destructive');
});
it('users.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.users.delete({ vendor_data_list: ['customer-1'] }),
	).rejects.toThrow(/response/);
});
it('businesses.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ count: 0, results: [], next: null, previous: null }),
		);
	expect(await api.businesses.list({ limit: 10 })).toEqual({
		count: 0,
		results: [],
		next: null,
		previous: null,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/businesses/?limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['businesses.list'].riskLevel).toBe('read');
});
it('businesses.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.businesses.list({ limit: 10 })).rejects.toThrow(/response/);
});
it('businesses.get sends GET with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
			status: 'ACTIVE',
			vendor_data: 'customer-1',
		}),
	);
	expect(await api.businesses.get({ vendor_data: 'customer-1' })).toEqual({
		didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
		status: 'ACTIVE',
		vendor_data: 'customer-1',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/businesses/customer-1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['businesses.get'].riskLevel).toBe('read');
});
it('businesses.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.businesses.get({ vendor_data: 'customer-1' }),
	).rejects.toThrow(/response/);
});
it('businesses.create sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
			status: 'ACTIVE',
			vendor_data: 'customer-1',
		}),
	);
	expect(
		await api.businesses.create({
			vendor_data: 'customer-1',
			display_name: 'Sample',
		}),
	).toEqual({
		didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
		status: 'ACTIVE',
		vendor_data: 'customer-1',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/businesses/create/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		vendor_data: 'customer-1',
		display_name: 'Sample',
	});
	expect(diditEndpointMeta['businesses.create'].riskLevel).toBe('destructive');
});
it('businesses.create rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.businesses.create({
			vendor_data: 'customer-1',
			display_name: 'Sample',
		}),
	).rejects.toThrow(/response/);
});
it('businesses.update sends PATCH with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
			status: 'ACTIVE',
			vendor_data: 'customer-1',
		}),
	);
	expect(
		await api.businesses.update({
			vendor_data: 'customer-1',
			display_name: 'Updated',
		}),
	).toEqual({
		didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
		status: 'ACTIVE',
		vendor_data: 'customer-1',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/businesses/customer-1/',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ display_name: 'Updated' });
	expect(diditEndpointMeta['businesses.update'].riskLevel).toBe('destructive');
});
it('businesses.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.businesses.update({
			vendor_data: 'customer-1',
			display_name: 'Updated',
		}),
	).rejects.toThrow(/response/);
});
it('businesses.changeStatus sends PATCH with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
			status: 'ACTIVE',
			vendor_data: 'customer-1',
		}),
	);
	expect(
		await api.businesses.changeStatus({
			vendor_data: 'customer-1',
			status: 'ACTIVE',
		}),
	).toEqual({
		didit_internal_id: 'aa000000-0000-4000-9000-000000000001',
		status: 'ACTIVE',
		vendor_data: 'customer-1',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/businesses/customer-1/update-status/',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ status: 'ACTIVE' });
	expect(diditEndpointMeta['businesses.changeStatus'].riskLevel).toBe(
		'destructive',
	);
});
it('businesses.changeStatus rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.businesses.changeStatus({
			vendor_data: 'customer-1',
			status: 'ACTIVE',
		}),
	).rejects.toThrow(/response/);
});
it('businesses.delete sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			deleted: 1,
			deleted_verifications: 0,
			deleted_transactions: 0,
		}),
	);
	expect(
		await api.businesses.delete({ vendor_data_list: ['customer-1'] }),
	).toEqual({ deleted: 1, deleted_verifications: 0, deleted_transactions: 0 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/businesses/delete/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		vendor_data_list: ['customer-1'],
	});
	expect(diditEndpointMeta['businesses.delete'].riskLevel).toBe('destructive');
});
it('businesses.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.businesses.delete({ vendor_data_list: ['customer-1'] }),
	).rejects.toThrow(/response/);
});
it('users.lookup sends POST with write permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			lookup_id: 'aa000000-0000-4000-9000-000000000001',
			requested: 1,
			found: 0,
			not_found: [{ identifier: 'customer-1', position: 0 }],
			expires_at: '2026-01-02T12:00:00Z',
		}),
	);
	expect(await api.users.lookup({ identifiers: ['customer-1'] })).toEqual({
		lookup_id: 'aa000000-0000-4000-9000-000000000001',
		requested: 1,
		found: 0,
		not_found: [{ identifier: 'customer-1', position: 0 }],
		expires_at: '2026-01-02T12:00:00Z',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://verification.didit.me/v3/users/lookup/');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		identifiers: ['customer-1'],
	});
	expect(diditEndpointMeta['users.lookup'].riskLevel).toBe('write');
});
it('users.lookup rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.users.lookup({ identifiers: ['customer-1'] }),
	).rejects.toThrow(/response/);
});
it('workflows.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ count: 0, results: [], next: null, previous: null }),
		);
	expect(await api.workflows.list({ limit: 10 })).toEqual({
		count: 0,
		results: [],
		next: null,
		previous: null,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/workflows/?limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['workflows.list'].riskLevel).toBe('read');
});
it('workflows.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.workflows.list({ limit: 10 })).rejects.toThrow(/response/);
});
it('workflows.get sends GET with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			workflow_id: 'aa000000-0000-4000-9000-000000000001',
			workflow_label: 'Onboarding',
			features: 'OCR',
		}),
	);
	expect(
		await api.workflows.get({
			settings_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		workflow_id: 'aa000000-0000-4000-9000-000000000001',
		workflow_label: 'Onboarding',
		features: 'OCR',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/workflows/aa000000-0000-4000-9000-000000000001/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['workflows.get'].riskLevel).toBe('read');
});
it('workflows.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.workflows.get({
			settings_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('workflows.create sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			workflow_id: 'aa000000-0000-4000-9000-000000000001',
			workflow_label: 'Onboarding',
			features: 'OCR',
		}),
	);
	expect(
		await api.workflows.create({
			workflow_label: 'Onboarding',
			status: 'draft',
			features: [{ feature: 'OCR' }],
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		workflow_id: 'aa000000-0000-4000-9000-000000000001',
		workflow_label: 'Onboarding',
		features: 'OCR',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://verification.didit.me/v3/workflows/');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		workflow_label: 'Onboarding',
		status: 'draft',
		features: [{ feature: 'OCR' }],
	});
	expect(diditEndpointMeta['workflows.create'].riskLevel).toBe('destructive');
});
it('workflows.create rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.workflows.create({
			workflow_label: 'Onboarding',
			status: 'draft',
			features: [{ feature: 'OCR' }],
		}),
	).rejects.toThrow(/response/);
});
it('workflows.update sends PATCH with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			workflow_id: 'aa000000-0000-4000-9000-000000000001',
			workflow_label: 'Onboarding',
			features: 'OCR',
		}),
	);
	expect(
		await api.workflows.update({
			workflow_label: 'Review',
			settings_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		workflow_id: 'aa000000-0000-4000-9000-000000000001',
		workflow_label: 'Onboarding',
		features: 'OCR',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/workflows/aa000000-0000-4000-9000-000000000001/',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ workflow_label: 'Review' });
	expect(diditEndpointMeta['workflows.update'].riskLevel).toBe('destructive');
});
it('workflows.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.workflows.update({
			workflow_label: 'Review',
			settings_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('workflows.delete sends DELETE with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api.workflows.delete({
			settings_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/workflows/aa000000-0000-4000-9000-000000000001/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['workflows.delete'].riskLevel).toBe('destructive');
});
it('workflows.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.workflows.delete({
			settings_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('lists.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ count: 0, results: [], next: null, previous: null }),
		);
	expect(await api.lists.list({ limit: 10 })).toEqual({
		count: 0,
		results: [],
		next: null,
		previous: null,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/lists/?limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['lists.list'].riskLevel).toBe('read');
});
it('lists.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.lists.list({ limit: 10 })).rejects.toThrow(/response/);
});
it('lists.get sends GET with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			name: 'Review',
			list_type: 'custom',
			entry_type: 'email',
		}),
	);
	expect(
		await api.lists.get({ list_uuid: 'aa000000-0000-4000-9000-000000000001' }),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		name: 'Review',
		list_type: 'custom',
		entry_type: 'email',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/lists/aa000000-0000-4000-9000-000000000001/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['lists.get'].riskLevel).toBe('read');
});
it('lists.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.lists.get({ list_uuid: 'aa000000-0000-4000-9000-000000000001' }),
	).rejects.toThrow(/response/);
});
it('lists.create sends POST with write permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			name: 'Review',
			list_type: 'custom',
			entry_type: 'email',
		}),
	);
	expect(
		await api.lists.create({
			name: 'Review',
			list_type: 'custom',
			entry_type: 'email',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		name: 'Review',
		list_type: 'custom',
		entry_type: 'email',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://verification.didit.me/v3/lists/');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Review',
		list_type: 'custom',
		entry_type: 'email',
	});
	expect(diditEndpointMeta['lists.create'].riskLevel).toBe('write');
});
it('lists.create rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.lists.create({
			name: 'Review',
			list_type: 'custom',
			entry_type: 'email',
		}),
	).rejects.toThrow(/response/);
});
it('lists.update sends PATCH with write permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ name: 'Reviewed', description: 'Manual review' }),
		);
	expect(
		await api.lists.update({
			name: 'Reviewed',
			description: 'Manual review',
			list_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ name: 'Reviewed', description: 'Manual review' });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/lists/aa000000-0000-4000-9000-000000000001/',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Reviewed',
		description: 'Manual review',
	});
	expect(diditEndpointMeta['lists.update'].riskLevel).toBe('write');
});
it('lists.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.lists.update({
			name: 'Reviewed',
			description: 'Manual review',
			list_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('lists.delete sends DELETE with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api.lists.delete({
			list_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/lists/aa000000-0000-4000-9000-000000000001/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['lists.delete'].riskLevel).toBe('destructive');
});
it('lists.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.lists.delete({ list_uuid: 'aa000000-0000-4000-9000-000000000001' }),
	).rejects.toThrow(/response/);
});
it('lists.entries sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ count: 0, results: [], next: null, previous: null }),
		);
	expect(
		await api.lists.entries({
			limit: 10,
			list_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ count: 0, results: [], next: null, previous: null });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/lists/aa000000-0000-4000-9000-000000000001/entries/?limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['lists.entries'].riskLevel).toBe('read');
});
it('lists.entries rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.lists.entries({
			limit: 10,
			list_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('lists.addEntry sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			value: 'sample@example.org',
		}),
	);
	expect(
		await api.lists.addEntry({
			value: 'sample@example.org',
			list_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		value: 'sample@example.org',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/lists/aa000000-0000-4000-9000-000000000001/entries/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		value: 'sample@example.org',
	});
	expect(diditEndpointMeta['lists.addEntry'].riskLevel).toBe('destructive');
});
it('lists.addEntry rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.lists.addEntry({
			value: 'sample@example.org',
			list_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('lists.deleteEntry sends DELETE with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api.lists.deleteEntry({
			list_uuid: 'aa000000-0000-4000-9000-000000000001',
			entry_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/lists/aa000000-0000-4000-9000-000000000001/entries/aa000000-0000-4000-9000-000000000001/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['lists.deleteEntry'].riskLevel).toBe('destructive');
});
it('lists.deleteEntry rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.lists.deleteEntry({
			list_uuid: 'aa000000-0000-4000-9000-000000000001',
			entry_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('blocklist.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ count: 0, results: [], next: null, previous: null }),
		);
	expect(await api.blocklist.list({ limit: 10 })).toEqual({
		count: 0,
		results: [],
		next: null,
		previous: null,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/blocklist/?limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['blocklist.list'].riskLevel).toBe('read');
});
it('blocklist.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.blocklist.list({ limit: 10 })).rejects.toThrow(/response/);
});
it('blocklist.add sends POST with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: 'Successfully updated blocklist.' }),
		);
	expect(
		await api.blocklist.add({
			session_id: 'aa000000-0000-4000-9000-000000000001',
			blocklist_email: true,
		}),
	).toEqual({ message: 'Successfully updated blocklist.' });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/blocklist/add/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		session_id: 'aa000000-0000-4000-9000-000000000001',
		blocklist_email: true,
	});
	expect(diditEndpointMeta['blocklist.add'].riskLevel).toBe('destructive');
});
it('blocklist.add rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.blocklist.add({
			session_id: 'aa000000-0000-4000-9000-000000000001',
			blocklist_email: true,
		}),
	).rejects.toThrow(/response/);
});
it('blocklist.remove sends POST with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: 'Successfully updated blocklist.' }),
		);
	expect(
		await api.blocklist.remove({
			session_id: 'aa000000-0000-4000-9000-000000000001',
			unblock_email: true,
		}),
	).toEqual({ message: 'Successfully updated blocklist.' });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/blocklist/remove/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		session_id: 'aa000000-0000-4000-9000-000000000001',
		unblock_email: true,
	});
	expect(diditEndpointMeta['blocklist.remove'].riskLevel).toBe('destructive');
});
it('blocklist.remove rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.blocklist.remove({
			session_id: 'aa000000-0000-4000-9000-000000000001',
			unblock_email: true,
		}),
	).rejects.toThrow(/response/);
});
it('cases.create sends POST with write permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			title: 'Review',
			status: 'OPEN',
		}),
	);
	expect(
		await api.cases.create({
			title: 'Review',
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		title: 'Review',
		status: 'OPEN',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/organization/aa000000-0000-4000-9000-000000000001/application/aa000000-0000-4000-9000-000000000001/cases/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ title: 'Review' });
	expect(diditEndpointMeta['cases.create'].riskLevel).toBe('write');
});
it('cases.create rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.cases.create({
			title: 'Review',
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('cases.get sends GET with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			title: 'Review',
			status: 'OPEN',
		}),
	);
	expect(
		await api.cases.get({
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		title: 'Review',
		status: 'OPEN',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/organization/aa000000-0000-4000-9000-000000000001/application/aa000000-0000-4000-9000-000000000001/cases/aa000000-0000-4000-9000-000000000001/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['cases.get'].riskLevel).toBe('read');
});
it('cases.get rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.cases.get({
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('cases.update sends PATCH with write permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			title: 'Review',
			status: 'OPEN',
		}),
	);
	expect(
		await api.cases.update({
			priority: 'HIGH',
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		title: 'Review',
		status: 'OPEN',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/organization/aa000000-0000-4000-9000-000000000001/application/aa000000-0000-4000-9000-000000000001/cases/aa000000-0000-4000-9000-000000000001/',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ priority: 'HIGH' });
	expect(diditEndpointMeta['cases.update'].riskLevel).toBe('write');
});
it('cases.update rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.cases.update({
			priority: 'HIGH',
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('cases.resolve sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			title: 'Review',
			status: 'OPEN',
		}),
	);
	expect(
		await api.cases.resolve({
			resolution: 'INCONCLUSIVE',
			note: 'Needs evidence',
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		title: 'Review',
		status: 'OPEN',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/organization/aa000000-0000-4000-9000-000000000001/application/aa000000-0000-4000-9000-000000000001/cases/aa000000-0000-4000-9000-000000000001/resolve/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		resolution: 'INCONCLUSIVE',
		note: 'Needs evidence',
	});
	expect(diditEndpointMeta['cases.resolve'].riskLevel).toBe('destructive');
});
it('cases.resolve rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.cases.resolve({
			resolution: 'INCONCLUSIVE',
			note: 'Needs evidence',
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('cases.transfer sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			title: 'Review',
			status: 'OPEN',
		}),
	);
	expect(
		await api.cases.transfer({
			target_blueprint: 'aa000000-0000-4000-9000-000000000001',
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		title: 'Review',
		status: 'OPEN',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/organization/aa000000-0000-4000-9000-000000000001/application/aa000000-0000-4000-9000-000000000001/cases/aa000000-0000-4000-9000-000000000001/transfer/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		target_blueprint: 'aa000000-0000-4000-9000-000000000001',
	});
	expect(diditEndpointMeta['cases.transfer'].riskLevel).toBe('destructive');
});
it('cases.transfer rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.cases.transfer({
			target_blueprint: 'aa000000-0000-4000-9000-000000000001',
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('cases.requestInfo sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			title: 'Review',
			status: 'OPEN',
		}),
	);
	expect(
		await api.cases.requestInfo({
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		title: 'Review',
		status: 'OPEN',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/organization/aa000000-0000-4000-9000-000000000001/application/aa000000-0000-4000-9000-000000000001/cases/aa000000-0000-4000-9000-000000000001/request-info/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['cases.requestInfo'].riskLevel).toBe('destructive');
});
it('cases.requestInfo rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.cases.requestInfo({
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('cases.list sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ count: 0, results: [], next: null, previous: null }),
		);
	expect(
		await api.cases.list({
			limit: 10,
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ count: 0, results: [], next: null, previous: null });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/organization/aa000000-0000-4000-9000-000000000001/application/aa000000-0000-4000-9000-000000000001/cases/?limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['cases.list'].riskLevel).toBe('read');
});
it('cases.list rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.cases.list({
			limit: 10,
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('cases.statistics sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ series: [], tables: {}, totals: {}, queue: {} }),
		);
	expect(
		await api.cases.statistics({
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ series: [], tables: {}, totals: {}, queue: {} });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/organization/aa000000-0000-4000-9000-000000000001/application/aa000000-0000-4000-9000-000000000001/cases/statistics/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['cases.statistics'].riskLevel).toBe('read');
});
it('cases.statistics rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.cases.statistics({
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('cases.delete sends DELETE with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api.cases.delete({
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/organization/aa000000-0000-4000-9000-000000000001/application/aa000000-0000-4000-9000-000000000001/cases/aa000000-0000-4000-9000-000000000001/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['cases.delete'].riskLevel).toBe('destructive');
});
it('cases.delete rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.cases.delete({
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('cases.notes sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ count: 0, results: [], next: null, previous: null }),
		);
	expect(
		await api.cases.notes({
			limit: 10,
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ count: 0, results: [], next: null, previous: null });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/organization/aa000000-0000-4000-9000-000000000001/application/aa000000-0000-4000-9000-000000000001/cases/aa000000-0000-4000-9000-000000000001/notes/?limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['cases.notes'].riskLevel).toBe('read');
});
it('cases.notes rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.cases.notes({
			limit: 10,
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('cases.addNote sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			comment: 'Review requested',
		}),
	);
	expect(
		await api.cases.addNote({
			comment: 'Review requested',
			is_internal: true,
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		comment: 'Review requested',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/organization/aa000000-0000-4000-9000-000000000001/application/aa000000-0000-4000-9000-000000000001/cases/aa000000-0000-4000-9000-000000000001/notes/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		comment: 'Review requested',
		is_internal: true,
	});
	expect(diditEndpointMeta['cases.addNote'].riskLevel).toBe('destructive');
});
it('cases.addNote rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.cases.addNote({
			comment: 'Review requested',
			is_internal: true,
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			case_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('webhooks.listDestinations sends GET with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json([
			{
				uuid: 'aa000000-0000-4000-9000-000000000001',
				label: 'Review',
				url: 'https://example.org/events',
				enabled: true,
				webhook_version: 'v3',
				subscribed_events: ['status.updated'],
			},
		]),
	);
	expect(await api.webhooks.listDestinations({})).toEqual([
		{
			uuid: 'aa000000-0000-4000-9000-000000000001',
			label: 'Review',
			url: 'https://example.org/events',
			enabled: true,
			webhook_version: 'v3',
			subscribed_events: ['status.updated'],
		},
	]);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/webhook/destinations/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['webhooks.listDestinations'].riskLevel).toBe('read');
});
it('webhooks.listDestinations rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.webhooks.listDestinations({})).rejects.toThrow(/response/);
});
it('webhooks.getDestination sends GET with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			label: 'Review',
			url: 'https://example.org/events',
			enabled: true,
			webhook_version: 'v3',
			subscribed_events: ['status.updated'],
		}),
	);
	expect(
		await api.webhooks.getDestination({
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		label: 'Review',
		url: 'https://example.org/events',
		enabled: true,
		webhook_version: 'v3',
		subscribed_events: ['status.updated'],
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/webhook/destinations/aa000000-0000-4000-9000-000000000001/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['webhooks.getDestination'].riskLevel).toBe('read');
});
it('webhooks.getDestination rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.getDestination({
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('webhooks.createDestination sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			label: 'Review',
			url: 'https://example.org/events',
			enabled: true,
			webhook_version: 'v3',
			subscribed_events: ['status.updated'],
		}),
	);
	expect(
		await api.webhooks.createDestination({
			label: 'Review',
			url: 'https://example.org/events',
			webhook_version: 'v3',
			subscribed_events: ['status.updated'],
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		label: 'Review',
		url: 'https://example.org/events',
		enabled: true,
		webhook_version: 'v3',
		subscribed_events: ['status.updated'],
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/webhook/destinations/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({
		label: 'Review',
		url: 'https://example.org/events',
		webhook_version: 'v3',
		subscribed_events: ['status.updated'],
	});
	expect(diditEndpointMeta['webhooks.createDestination'].riskLevel).toBe(
		'destructive',
	);
});
it('webhooks.createDestination rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.createDestination({
			label: 'Review',
			url: 'https://example.org/events',
			webhook_version: 'v3',
			subscribed_events: ['status.updated'],
		}),
	).rejects.toThrow(/response/);
});
it('webhooks.updateDestination sends PATCH with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			label: 'Review',
			url: 'https://example.org/events',
			enabled: true,
			webhook_version: 'v3',
			subscribed_events: ['status.updated'],
		}),
	);
	expect(
		await api.webhooks.updateDestination({
			enabled: true,
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		label: 'Review',
		url: 'https://example.org/events',
		enabled: true,
		webhook_version: 'v3',
		subscribed_events: ['status.updated'],
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/webhook/destinations/aa000000-0000-4000-9000-000000000001/',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(JSON.parse(String(init?.body))).toEqual({ enabled: true });
	expect(diditEndpointMeta['webhooks.updateDestination'].riskLevel).toBe(
		'destructive',
	);
});
it('webhooks.updateDestination rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.updateDestination({
			enabled: true,
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('webhooks.deleteDestination sends DELETE with destructive permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api.webhooks.deleteDestination({
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ status: 204 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/webhook/destinations/aa000000-0000-4000-9000-000000000001/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['webhooks.deleteDestination'].riskLevel).toBe(
		'destructive',
	);
});
it('webhooks.deleteDestination rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.deleteDestination({
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('webhooks.listDeliveries sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ count: 0, results: [], next: null, previous: null }),
		);
	expect(
		await api.webhooks.listDeliveries({
			limit: 10,
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ count: 0, results: [], next: null, previous: null });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/webhook/destinations/aa000000-0000-4000-9000-000000000001/deliveries/?limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['webhooks.listDeliveries'].riskLevel).toBe('read');
});
it('webhooks.listDeliveries rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.listDeliveries({
			limit: 10,
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('webhooks.getDelivery sends GET with read permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			webhook_type: 'status.updated',
			response_status: 200,
		}),
	);
	expect(
		await api.webhooks.getDelivery({
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
			delivery_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		webhook_type: 'status.updated',
		response_status: 200,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/webhook/destinations/aa000000-0000-4000-9000-000000000001/deliveries/aa000000-0000-4000-9000-000000000001/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['webhooks.getDelivery'].riskLevel).toBe('read');
});
it('webhooks.getDelivery rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.getDelivery({
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
			delivery_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('webhooks.resend sends POST with destructive permissions', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			uuid: 'aa000000-0000-4000-9000-000000000001',
			webhook_type: 'status.updated',
			response_status: 200,
		}),
	);
	expect(
		await api.webhooks.resend({
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
			delivery_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({
		uuid: 'aa000000-0000-4000-9000-000000000001',
		webhook_type: 'status.updated',
		response_status: 200,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/webhook/destinations/aa000000-0000-4000-9000-000000000001/deliveries/aa000000-0000-4000-9000-000000000001/resend/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['webhooks.resend'].riskLevel).toBe('destructive');
});
it('webhooks.resend rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.resend({
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
			delivery_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('webhooks.analytics sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ summary: {}, points: [] }));
	expect(
		await api.webhooks.analytics({
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ summary: {}, points: [] });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/webhook/destinations/aa000000-0000-4000-9000-000000000001/analytics/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['webhooks.analytics'].riskLevel).toBe('read');
});
it('webhooks.analytics rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.analytics({
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});
it('webhooks.activity sends GET with read permissions', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ count: 0, results: [], next: null, previous: null }),
		);
	expect(
		await api.webhooks.activity({
			limit: 10,
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).toEqual({ count: 0, results: [], next: null, previous: null });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe(
		'https://verification.didit.me/v3/organization/aa000000-0000-4000-9000-000000000001/application/aa000000-0000-4000-9000-000000000001/webhook/destinations/aa000000-0000-4000-9000-000000000001/activity/?limit=10',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe(key);
	expect(init?.body).toBeUndefined();
	expect(diditEndpointMeta['webhooks.activity'].riskLevel).toBe('read');
});
it('webhooks.activity rejects malformed success bodies', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.webhooks.activity({
			limit: 10,
			organization_id: 'aa000000-0000-4000-9000-000000000001',
			application_id: 'aa000000-0000-4000-9000-000000000001',
			destination_uuid: 'aa000000-0000-4000-9000-000000000001',
		}),
	).rejects.toThrow(/response/);
});

it('rejects changes on readonly accounts before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const client = createCorsair({
		plugins: [didit({ key, permissions: { mode: 'readonly' } })],
	});
	await expect(
		client.didit.api.sessions.create({
			workflow_id: 'aa000000-0000-4000-9000-000000000001',
			vendor_data: 'customer-1',
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('does not replay a mutation on server failure', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.sessions.create({
			workflow_id: 'aa000000-0000-4000-9000-000000000001',
			vendor_data: 'customer-1',
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});
it('rejects unexpected fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const valid: Parameters<typeof api.sessions.create>[0] = {
		workflow_id: 'aa000000-0000-4000-9000-000000000001',
		vendor_data: 'customer-1',
	};
	const input = { ...valid, unexpected: true };
	await expect(api.sessions.create(input)).rejects.toThrow(/input/);
	expect(wire).not.toHaveBeenCalled();
});
it('returns the private creation fields to the caller and separates the retry key', async () => {
	const id = 'aa000000-0000-4000-9000-000000000001';
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			session_id: id,
			status: 'Not Started',
			session_token: 'private',
			metadata: { order: 1 },
			callback: 'https://example.test/done',
		}),
	);
	expect(
		await api.sessions.create({ workflow_id: id, idempotencyKey: id }),
	).toEqual({
		session_id: id,
		status: 'Not Started',
		session_token: 'private',
		metadata: { order: 1 },
		callback: 'https://example.test/done',
	});
	const init = wire.mock.calls[0]![1];
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(id);
	expect(JSON.parse(String(init?.body))).toEqual({ workflow_id: id });
});
it('rejects empty bulk selectors and missing event filters', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(api.users.delete({ vendor_data_list: [] })).rejects.toThrow(
		/input/,
	);
	await expect(api.businesses.delete({})).rejects.toThrow(/input/);
	await expect(
		api.webhooks.createDestination({
			url: 'https://example.org',
			label: 'Events',
			subscribed_events: [],
		}),
	).rejects.toThrow(/input/);
	expect(wire).not.toHaveBeenCalled();
});

// Provider examples in https://docs.didit.me/sessions-api/retrieve-session
const timeline = {
	events: [
		{
			event_type: 'WORKFLOW_BRANCH_EVALUATED',
			sent_at: 1789336414007,
			details: {
				node_id: 'branch-1',
				matched_branch_id: null,
				fallback: true,
				next_node_id: 'status-1',
			},
		},
	],
	workflow_terminal_node_id: 'status-1',
	workflow_version: 2,
	workflow_type: 'KYC',
	workflow_version_id: 'v2',
	features: [{ feature: 'OCR', node_id: 'feature_ocr' }],
	activity_reviews: [{ comment: 'Reviewed' }],
	blocklisted: { document: false },
	cost_breakdown: [
		{
			usage_type: 'OCR',
			price: '0.50',
			details: {},
			created_at: '2026-10-01T08:31:04Z',
		},
	],
	session_type: 'HOSTED',
	api_service: null,
	has_device_nfc_support: false,
};
const history = {
	resubmissions: [
		{
			number: 1,
			created_at: '2026-10-01T08:31:04.512Z',
			previous_status: 'In Review',
			nodes: [{ node_id: 'feature_ocr', feature: 'OCR' }],
			reasons: { feature_ocr: 'Image blurry' },
			requested_by: {
				name: 'Reviewer',
				email: 'review@example.org',
				type: 'USER',
			},
			results: {
				id_verifications: [
					{
						node_id: 'feature_ocr',
						status: 'Declined',
						warnings: [{ risk: 'IMAGE_TOO_BLURRY', log_type: 'error' }],
					},
				],
			},
		},
	],
};
it.each([
	['events', timeline],
	['resubmissions', history],
	['events,resubmissions', { ...timeline, ...history }],
] as const)(
	'preserves the requested session expansion %s',
	async (include, section) => {
		const sessionId = 'aa000000-0000-4000-9000-000000000001';
		const body = {
			session_id: sessionId,
			status: 'In Review',
			id_verifications: [{ node_id: 'feature_ocr', status: 'Approved' }],
			...section,
		};
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(body));
		expect(await api.sessions.get({ sessionId, include })).toEqual(body);
		expect(
			new URL(String(wire.mock.calls[0]?.[0])).searchParams.get('include'),
		).toBe(include);
	},
);
it('retains earlier business results with no event timeline and nullable reviewer fields', async () => {
	const sessionId = 'aa000000-0000-4000-9000-000000000001';
	const body = {
		session_id: sessionId,
		session_kind: 'business',
		status: 'Approved',
		features: ['KYB_DOCUMENTS'],
		resubmissions: [
			{
				number: 1,
				created_at: '2026-10-01T08:31:04Z',
				previous_status: 'In Review',
				nodes: [{ node_id: 'doc', feature: 'KYB_DOCUMENTS' }],
				reasons: null,
				requested_by: null,
				results: {
					document_verifications: [{ node_id: 'doc', status: 'Declined' }],
				},
			},
		],
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(body));
	expect(
		await api.sessions.get({ sessionId, include: 'events,resubmissions' }),
	).toEqual(body);
});
it.each([
	{ events: [{ event_type: 'LOG', sent_at: 'yesterday' }] },
	{
		resubmissions: [
			{ ...history.resubmissions[0], results: { id_verifications: 'bad' } },
		],
	},
])('rejects malformed session history %#', async (section) => {
	const sessionId = 'aa000000-0000-4000-9000-000000000001';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ session_id: sessionId, status: 'Approved', ...section }),
		);
	await expect(
		api.sessions.get({ sessionId, include: 'events,resubmissions' }),
	).rejects.toThrow(/response/);
});

const sessionId = 'aa000000-0000-4000-9000-000000000001';
it('retains manual and automatic outcomes and the reviewer clock', async () => {
	const result = {
		session_id: sessionId,
		status: 'Approved',
		status_override: {
			overridden_at: '2026-12-14T14:00:00Z',
			automatic_status: 'Declined',
		},
		assignee: { email: 'tester@example.org', assigned_at: null },
		waiting_since: null,
		sla_due_at: null,
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(result));
	expect(await api.sessions.get({ sessionId })).toEqual(result);
});
it('lists verification step statuses separately from the decision feature list', async () => {
	const page = {
		count: 1,
		results: [
			{
				session_id: sessionId,
				status: 'Approved',
				didit_internal_id: sessionId,
				features: [{ feature: 'LIVENESS', status: 'Approved' }],
			},
		],
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(page));
	expect(await api.sessions.list({})).toEqual(page);
});
it('combines both explicit user selectors but rejects empty and unscoped requests', async () => {
	const body = {
		vendor_data_list: ['first'],
		didit_internal_id_list: [sessionId],
	};
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			deleted: 2,
			deleted_verifications: 0,
			deleted_transactions: 0,
			retained_face_templates: [],
		}),
	);
	for (const invalid of [
		{},
		{ vendor_data_list: [' '] },
		{ ...body, delete_all: true },
	])
		await expect(api.users.delete(invalid)).rejects.toThrow(/input/);
	await api.users.delete(body);
	expect(wire).toHaveBeenCalledTimes(1);
	expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual(body);
});
